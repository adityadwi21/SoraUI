{{-- $orders comes from Order::paginate() --}}
<nav aria-label="pagination" class="sora-pagination">
  <ul class="sora-pagination__content">
    @foreach ($orders->getUrlRange(1, $orders->lastPage()) as $page => $url)
      <li class="sora-pagination__item">
        <a
          @class(['sora-pagination__link', 'sora-pagination__link--active' => $page === $orders->currentPage()])
          @if ($page === $orders->currentPage()) aria-current="page" @endif
          href="{{ $url }}"
        >
          {{ $page }}
        </a>
      </li>
    @endforeach
  </ul>
</nav>
