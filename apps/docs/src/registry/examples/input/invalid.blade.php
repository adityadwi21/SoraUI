<div style="display: grid; gap: 0.5rem; width: 100%; max-width: 320px">
  <label class="sora-label" for="work-email">Work email</label>
  <input
    @class(['sora-input sora-input--md', 'sora-input--error' => $errors->has('email')])
    id="work-email"
    name="email"
    type="email"
    value="{{ old('email') }}"
    @error('email') aria-invalid="true" aria-describedby="work-email-error" @enderror
  >
  @error('email')
    <p id="work-email-error" class="sora-input__message">{{ $message }}</p>
  @enderror
</div>
