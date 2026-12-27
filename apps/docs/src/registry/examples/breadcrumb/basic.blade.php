@php($links = ['Home' => url('/'), 'Settings' => url('/settings')])

<nav aria-label="breadcrumb" class="sora-breadcrumb">
  <ol class="sora-breadcrumb__list">
    @foreach ($links as $label => $url)
      <li class="sora-breadcrumb__item">
        <a class="sora-breadcrumb__link" href="{{ $url }}">{{ $label }}</a>
      </li>
      <li role="presentation" aria-hidden="true" class="sora-breadcrumb__separator">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
      </li>
    @endforeach
    <li class="sora-breadcrumb__item">
      <span class="sora-breadcrumb__page" aria-current="page">Security</span>
    </li>
  </ol>
</nav>
