import React, { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  Badge,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  DataTable,
  FileUploader,
  Input,
  InputOTP,
  Label,
  NumberInput,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Separator,
  Slider,
  Statistic,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Timeline,
  TimelineItem,
} from "@soraui/react";
import { CloudRain } from "lucide-react";

/** Hours of today with the rain the station expects, in mm. */
const RAIN = [
  ["12", 0.4],
  ["13", 1.1],
  ["14", 4.8],
  ["15", 9.2],
  ["16", 7.6],
  ["17", 3.1],
  ["18", 0.9],
  ["19", 0.2],
] as const;
const MAX_RAIN = 10;

/** A small, working weather station: the hero of the home page. */
export const StationPanel: React.FC = () => {
  const [limit, setLimit] = useState(5);
  const [alerts, setAlerts] = useState(true);
  const over = RAIN.filter(([, mm]) => mm >= limit);

  return (
    <Card elevated className="home-station">
      <CardHeader>
        <div className="home-row">
          <CardTitle>Kemayoran station</CardTitle>
          <Badge variant="outline">Example data</Badge>
        </div>
        <CardDescription>Jakarta, 4 m above sea level</CardDescription>
      </CardHeader>
      <CardContent className="home-stack">
        <div className="home-stats">
          <Statistic title="Temperature" value="31.4" suffix="°C" />
          <Statistic title="Humidity" value="78" suffix="%" />
          <Statistic title="Wind" value="12" suffix="km/h" />
        </div>
        <Separator />
        <div>
          <div className="home-row">
            <span className="home-label">Rain expected today</span>
            <span className="home-muted">mm per hour</span>
          </div>
          <ul className="home-rain">
            {RAIN.map(([hour, mm]) => (
              <li key={hour} data-over={alerts && mm >= limit}>
                <span className="home-rain-value">{mm}</span>
                <span
                  className="home-rain-bar"
                  style={{ height: `${(mm / MAX_RAIN) * 72 + 2}px` }}
                />
                <span className="home-muted">{hour}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="home-row">
            <Label htmlFor="rain-alerts">Warn me about heavy rain</Label>
            <Switch
              id="rain-alerts"
              checked={alerts}
              onCheckedChange={setAlerts}
            />
          </div>
          <Slider
            aria-label="Warn from this much rain, in mm per hour"
            min={1}
            max={MAX_RAIN}
            value={limit}
            onValueChange={setLimit}
            disabled={!alerts}
          />
          <p className="home-muted" aria-live="polite">
            {!alerts
              ? "Warnings are off."
              : over.length === 0
                ? `No hour today reaches ${limit} mm.`
                : `From ${limit} mm: ${over.map(([hour]) => `${hour}.00`).join(", ")}`}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

const STATIONS = [
  { id: "1", name: "Kemayoran", temp: 31.4, seen: "2 min ago" },
  { id: "2", name: "Bandung", temp: 24.8, seen: "4 min ago" },
  { id: "3", name: "Juanda", temp: 32.1, seen: "9 min ago" },
  { id: "4", name: "Ngurah Rai", temp: 30.2, seen: "1 min ago" },
];

const CITIES = [
  { value: "jakarta", label: "Jakarta" },
  { value: "bandung", label: "Bandung" },
  { value: "surabaya", label: "Surabaya" },
  { value: "denpasar", label: "Denpasar" },
];

/** Live examples, each with the docs page it belongs to. */
const GALLERY: { id: string; name: string; render: () => React.ReactNode }[] = [
  {
    id: "data-table",
    name: "Data Table",
    render: () => (
      <DataTable
        data={STATIONS}
        searchable={false}
        getRowId={(station) => station.id}
        columns={[
          { accessorKey: "name", header: "Station", sortable: true },
          { accessorKey: "temp", header: "°C", sortable: true },
          { accessorKey: "seen", header: "Last report" },
        ]}
      />
    ),
  },
  {
    id: "alert",
    name: "Alert",
    render: () => (
      <Alert>
        <CloudRain size={16} />
        <AlertTitle>Heavy rain from 14.00 to 16.00</AlertTitle>
        <AlertDescription>
          The gauge may overflow. Readings above 50 mm are not exact.
        </AlertDescription>
      </Alert>
    ),
  },
  {
    id: "tabs",
    name: "Tabs",
    render: () => (
      <Tabs defaultValue="today">
        <TabsList>
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">Week</TabsTrigger>
          <TabsTrigger value="month">Month</TabsTrigger>
        </TabsList>
        <TabsContent value="today">
          27.3 mm so far, most of it at 15.00.
        </TabsContent>
        <TabsContent value="week">112 mm, against 96 mm last week.</TabsContent>
        <TabsContent value="month">341 mm on 19 rainy days.</TabsContent>
      </Tabs>
    ),
  },
  {
    id: "calendar",
    name: "Calendar",
    render: () => <Calendar mode="single" defaultSelected={new Date()} />,
  },
  {
    id: "combobox",
    name: "Combobox",
    render: () => (
      <Combobox options={CITIES} placeholder="Find a city" aria-label="City" />
    ),
  },
  {
    id: "radio-group",
    name: "Radio Group",
    render: () => (
      <RadioGroup defaultValue="metric" aria-label="Units">
        <RadioGroupItem value="metric">Metric, °C and mm</RadioGroupItem>
        <RadioGroupItem value="imperial">Imperial, °F and in</RadioGroupItem>
      </RadioGroup>
    ),
  },
  {
    id: "file-uploader",
    name: "File Uploader",
    render: () => (
      <FileUploader accept=".csv" promptText="Drop a CSV with old readings" />
    ),
  },
  {
    id: "timeline",
    name: "Timeline",
    render: () => (
      <Timeline>
        <TimelineItem active>Sensor cleaned, 09.10</TimelineItem>
        <TimelineItem>Battery replaced, 08.45</TimelineItem>
        <TimelineItem>Station went offline, 07.58</TimelineItem>
      </Timeline>
    ),
  },
  {
    id: "input-otp",
    name: "Input OTP",
    render: () => <InputOTP length={6} aria-label="Pairing code" />,
  },
  {
    id: "accordion",
    name: "Accordion",
    render: () => (
      <Accordion type="single" collapsible defaultValue="often">
        <AccordionItem value="often">
          <AccordionTrigger>How often do stations report?</AccordionTrigger>
          <AccordionContent>Every ten minutes.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="offline">
          <AccordionTrigger>What if one goes offline?</AccordionTrigger>
          <AccordionContent>
            It stores readings and sends them when it is back.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "progress",
    name: "Progress",
    render: () => (
      <div className="home-stack">
        <div className="home-row">
          <span className="home-label">Importing readings</span>
          <span className="home-muted">640 of 1,000</span>
        </div>
        <Progress value={64} aria-label="Importing readings" />
      </div>
    ),
  },
  {
    id: "number-input",
    name: "Number Input",
    render: () => (
      <div className="home-stack" style={{ justifyItems: "start" }}>
        <Label htmlFor="height">Mast height, in meters</Label>
        <NumberInput id="height" defaultValue={10} min={2} max={30} />
      </div>
    ),
  },
  {
    id: "avatar",
    name: "Avatar",
    render: () => (
      <AvatarGroup max={4}>
        {["RS", "BP", "DW", "MK", "LN", "AH"].map((initials) => (
          <Avatar key={initials}>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
    ),
  },
  {
    id: "textarea",
    name: "Textarea",
    render: () => (
      <div className="home-stack">
        <Label htmlFor="station-name">Station name</Label>
        <Input id="station-name" defaultValue="Kemayoran" />
        <Label htmlFor="station-note">Note</Label>
        <Textarea
          id="station-note"
          defaultValue="Key is with the building guard."
        />
        <label className="home-check">
          <Checkbox defaultChecked />
          Show on the public map
        </label>
        <Button>Save station</Button>
      </div>
    ),
  },
];

export const ComponentGallery: React.FC<{
  onNavigate: (path: string) => void;
}> = ({ onNavigate }) => (
  <div className="home-gallery">
    {GALLERY.map(({ id, name, render }) => {
      const href = `/docs/components/base/${id}`;
      return (
        <div key={id} className="home-cell">
          {render()}
          <a
            href={href}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              onNavigate(href);
            }}
          >
            {name}
          </a>
        </div>
      );
    })}
  </div>
);
