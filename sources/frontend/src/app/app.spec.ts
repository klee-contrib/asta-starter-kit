import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { OAuthService } from 'angular-oauth2-oidc';
import { of } from 'rxjs';
import { App } from './app';
import { AuthService } from '../services/securite/auth/auth.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideHttpClient(),
        {
          provide: AuthService,
          useValue: {
            authenticationProperties: () =>
              of({
                authority: 'http://localhost:8090/realms/asta',
                clientId: 'asta',
                requireHttps: false,
              }),
          },
        },
        {
          provide: OAuthService,
          useValue: {
            configure: () => undefined,
            loadDiscoveryDocumentAndTryLogin: async () => undefined,
            setupAutomaticSilentRefresh: () => undefined,
            hasValidAccessToken: () => false,
            initLoginFlow: () => undefined,
            logOut: () => undefined,
          },
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    await fixture.whenStable();
    expect((app as any).title()).toContain('asta-starter-kit');
  });
});
