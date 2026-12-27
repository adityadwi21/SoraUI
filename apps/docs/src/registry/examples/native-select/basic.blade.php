@php($statuses = ['todo' => 'To do', 'doing' => 'In progress', 'done' => 'Done'])

<span class="sora-native-select">
  <select class="sora-native-select__control" name="status" aria-label="Status">
    <option value="" disabled @selected(!old('status'))>Select a status</option>
    @foreach ($statuses as $value => $label)
      <option value="{{ $value }}" @selected(old('status') === $value)>
        {{ $label }}
      </option>
    @endforeach
  </select>
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sora-native-select__icon" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
</span>
