/// <reference types="node" />
import { build, transform } from "esbuild";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import postcss, { type AtRule, type Rule } from "postcss";

const SRC = join(__dirname, "src");
const COMPONENTS = join(SRC, "components");

/** `sora-card__title--lg` belongs to the block `sora-card`. */
const blocksOf = (selector: string) =>
  [...selector.matchAll(/\.(sora-[\w-]+)/g)].map(([, name]) =>
    name!.replace(/(__|--).*/, ""),
  );

interface Component {
  name: string;
  source: string;
  css: string;
  /** Components whose styles this one needs too. */
  needs: Set<string>;
}

async function readComponents(): Promise<Component[]> {
  return Promise.all(
    (await readdir(COMPONENTS)).map(async (name) => {
      const dir = join(COMPONENTS, name);
      const files = await readdir(dir);
      const read = (file: string) => readFile(join(dir, file), "utf8");
      const source = (
        await Promise.all(
          files
            .filter((f) => /\.tsx?$/.test(f) && !f.includes(".test."))
            .map(read),
        )
      ).join("\n");
      const needs = [...source.matchAll(/from "\.\.\/([\w-]+)\/[\w-]+"/g)];
      return {
        name,
        source,
        css: files.includes(`${name}.css`) ? await read(`${name}.css`) : "",
        needs: new Set(needs.map(([, other]) => other!)),
      };
    }),
  );
}

/** Which components draw each block, by the class names in their source. */
function findOwners(components: Component[]): Map<string, Set<string>> {
  const owners = new Map<string, Set<string>>();
  for (const { name, source } of components)
    for (const [block] of source.matchAll(
      /sora-[a-z0-9-]+?(?=__|--|["'`\s.])/g,
    ))
      owners.set(block, (owners.get(block) ?? new Set()).add(name));

  // A block with the name of a component is that component's own
  for (const component of components) {
    const block = `sora-${component.name}`;
    for (const user of owners.get(block) ?? [])
      if (user !== component.name)
        components.find((c) => c.name === user)!.needs.add(component.name);
    if (owners.has(block)) owners.set(block, new Set([component.name]));
  }
  return owners;
}

/** Keeps the rules of styles.css for which `keep` returns true. */
function pick(css: string, keep: (blocks: string[]) => boolean): string {
  const root = postcss.parse(css);
  root.walkComments((comment) => void comment.remove());
  root.walkRules((rule: Rule) => {
    if ((rule.parent as AtRule | undefined)?.name?.endsWith("keyframes"))
      return;
    const selectors = rule.selectors.filter((s) => keep(blocksOf(s)));
    if (selectors.length) rule.selectors = selectors;
    else rule.remove();
  });
  const isUsed = (name: string) => {
    let used = false;
    root.walkDecls(/^animation/, (decl) => {
      if (decl.value.split(/[\s,]+/).includes(name)) used = true;
    });
    return used;
  };
  root.walkAtRules((rule) => {
    const isKeyframes = rule.name.endsWith("keyframes");
    if (isKeyframes ? !isUsed(rule.params) : rule.nodes?.length === 0)
      rule.remove();
  });
  return root.toString();
}

/**
 * Writes dist/styles.css with everything, and dist/styles/<component>.css for
 * apps that load only what they use. Those import base.css and the files of
 * the components they build on.
 */
export async function buildCss(dist: string) {
  const result = await build({
    entryPoints: [join(SRC, "all.css")],
    bundle: true,
    minify: true,
    write: false,
  });
  const full = result.outputFiles[0]!.text;
  await writeFile(join(dist, "styles.css"), full);
  await writeFile(join(dist, "index.css"), full);

  const shared = await readFile(join(SRC, "styles.css"), "utf8");
  const components = await readComponents();
  const owners = findOwners(components);
  await mkdir(join(dist, "styles"), { recursive: true });
  const write = async (name: string, css: string, imports: string[] = []) => {
    const { code } = await transform(css, { loader: "css", minify: true });
    const head = imports.map((file) => `@import"./${file}.css";`).join("");
    await writeFile(join(dist, "styles", `${name}.css`), head + code);
  };

  await write(
    "base",
    pick(shared, (blocks) => !blocks.some((block) => owners.has(block))),
  );
  await Promise.all(
    components.map(({ name, css, needs }) => {
      const own = pick(shared, (blocks) =>
        blocks.some((block) => owners.get(block)?.has(name)),
      );
      // Animations that styles.css defines for more than one component
      const keyframes = pick(
        shared + css,
        (blocks) => css !== "" && blocks.length > 0 && css.includes(blocks[0]!),
      )
        .match(/@keyframes [\w-]+ \{[\s\S]*?\n\}/g)
        ?.filter((frames) => !own.includes(frames) && !css.includes(frames));
      return write(name, (keyframes ?? []).join("\n") + own + css, [
        "base",
        ...[...needs].filter((other) => other !== name).sort(),
      ]);
    }),
  );
}
