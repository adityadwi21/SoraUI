<div style="display: grid; gap: 0.5rem; width: 100%; max-width: 360px">
  <label class="sora-label" for="refund-reason">Reason for the refund</label>
  <textarea
    @class(['sora-textarea', 'sora-textarea--error' => $errors->has('reason')])
    id="refund-reason"
    name="reason"
    @error('reason') aria-invalid="true" aria-describedby="refund-reason-error" @enderror
  >{{ old('reason') }}</textarea>
  @error('reason')
    <p
      class="sora-text sora-text--body_sm"
      id="refund-reason-error"
      style="color: var(--ui-destructive)"
    >
      {{ $message }}
    </p>
  @enderror
</div>
