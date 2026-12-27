<div class="sora-table-container">
  <table class="sora-table">
    <caption class="sora-table__caption">Recent invoices</caption>
    <thead class="sora-table__header">
      <tr class="sora-table__row">
        <th scope="col" class="sora-table__head">Invoice</th>
        <th scope="col" class="sora-table__head">Status</th>
        <th scope="col" class="sora-table__head">Method</th>
        <th scope="col" style="text-align: end" class="sora-table__head">
          Amount
        </th>
      </tr>
    </thead>
    <tbody class="sora-table__body">
      @forelse ($invoices as $invoice)
        <tr class="sora-table__row">
          <td style="font-weight: 500" class="sora-table__cell">{{ $invoice->number }}</td>
          <td class="sora-table__cell">{{ $invoice->status }}</td>
          <td class="sora-table__cell">{{ $invoice->method }}</td>
          <td style="text-align: end" class="sora-table__cell">
            Rp {{ number_format($invoice->amount, 0, ',', '.') }}
          </td>
        </tr>
      @empty
        <tr class="sora-table__row">
          <td colspan="4" class="sora-table__cell">No invoices yet.</td>
        </tr>
      @endforelse
    </tbody>
  </table>
</div>
