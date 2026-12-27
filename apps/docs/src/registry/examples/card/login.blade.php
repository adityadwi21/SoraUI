<div class="sora-card" style="width: 100%; max-width: 360px">
  <div class="sora-card__header">
    <h3 class="sora-card__title">Log in to your account</h3>
    <p class="sora-card__description">Use the email you signed up with.</p>
    <div class="sora-card__action">
      <a href="{{ url('/register') }}" class="sora-button sora-button--link sora-button--sm">
        Sign up
      </a>
    </div>
  </div>
  <div class="sora-card__content">
    <form
      id="card-login"
      method="POST"
      action="{{ url('/login') }}"
      style="display: grid; gap: 1rem"
    >
      @csrf
      <div style="display: grid; gap: 0.5rem">
        <label class="sora-label" for="card-email">Email</label>
        <input
          @class(['sora-input sora-input--md', 'sora-input--error' => $errors->has('email')])
          id="card-email"
          name="email"
          type="email"
          value="{{ old('email') }}"
          autocomplete="email"
          required
          @error('email') aria-invalid="true" aria-describedby="card-email-error" @enderror
        >
        @error('email')
          <p id="card-email-error" class="sora-input__message">{{ $message }}</p>
        @enderror
      </div>
      <div style="display: grid; gap: 0.5rem">
        <label class="sora-label" for="card-password">Password</label>
        <input
          class="sora-input sora-input--md"
          id="card-password"
          name="password"
          type="password"
          autocomplete="current-password"
          required
        >
      </div>
    </form>
  </div>
  <div class="sora-card__footer">
    <button
      type="submit"
      class="sora-button sora-button--primary sora-button--md"
      form="card-login"
      style="width: 100%"
    >
      Log in
    </button>
  </div>
</div>
