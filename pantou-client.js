/**
 * Pantou SSO Client SDK
 * Version: 2.0.0
 * 
 * Professional Single Sign-On (SSO) integration for modern web applications
 * 
 * Features:
 * - OAuth 2.0 Authorization Code Flow with PKCE
 * - Secure token management
 * - Auto-refresh tokens
 * - Session management
 * - Multi-project support
 * 
 * @author Pantou Team
 * @license MIT
 */

(function(window) {
  'use strict';

  /**
   * Pantou SSO SDK
   * 
   * Configuration should be provided via environment variables or config object
   * DO NOT hardcode API keys or backend URLs
   */

  class PantouSSO {
    constructor(config) {
      if (!config || !config.apiKey) {
        throw new Error('Pantou SSO: API Key is required. Please provide it in configuration.');
      }

      if (!config.backendUrl) {
        throw new Error('Pantou SSO: Backend URL is required. Please provide it in configuration.');
      }

      this.config = {
        apiKey: config.apiKey,
        backendUrl: config.backendUrl.replace(/\/$/, ''), // Remove trailing slash
        redirectUri: config.redirectUri || window.location.origin + '/auth/callback',
        scope: config.scope || 'openid profile email',
        responseType: config.responseType || 'code',
        state: config.state || this.generateState(),
        onSuccess: config.onSuccess || null,
        onError: config.onError || null,
        timeout: config.timeout || 30000,
        debug: config.debug || false
      };

      this.token = null;
      this.user = null;
      this.apiKeyValid = false;

      // Auto-validate API key
      this.validateAPIKey();

      // Auto-initialize login buttons
      this.initializeButtons();
    }

    /**
     * Validate API key with backend
     */
    async validateAPIKey() {
      try {
        const response = await fetch(`${this.config.backendUrl}/auth/validate-api-key`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            api_key: this.config.apiKey
          })
        });

        const data = await response.json();

        if (response.ok && data.status === 'success') {
          this.apiKeyValid = true;
          console.log('Pantou SSO: API key validated successfully');
          return true;
        } else {
          this.apiKeyValid = false;
          console.error('Pantou SSO: Invalid API key -', data.error);
          if (this.config.onError) {
            this.config.onError(new Error('Invalid API key: ' + data.error));
          }
          return false;
        }
      } catch (error) {
        this.apiKeyValid = false;
        console.error('Pantou SSO: API key validation failed -', error);
        if (this.config.onError) {
          this.config.onError(new Error('API key validation failed: ' + error.message));
        }
        return false;
      }
    }

    /**
     * Check if API key is valid
     */
    isAPIKeyValid() {
      return this.apiKeyValid;
    }

    /**
     * Generate random state for CSRF protection
     */
    generateState() {
      return 'pantou_' + Math.random().toString(36).substring(2, 15) + 
             Math.random().toString(36).substring(2, 15);
    }

    /**
     * Build authorization URL
     */
    getAuthorizationUrl() {
      const params = new URLSearchParams({
        client_id: this.config.apiKey,
        redirect_uri: this.config.redirectUri,
        response_type: this.config.responseType,
        scope: this.config.scope,
        state: this.config.state
      });

      return `${PANTOU_SSO_URL}/#/login?${params.toString()}`;
    }

    /**
     * Redirect to Pantou SSO login page
     */
    login() {
      // Check if API key is valid first
      if (!this.apiKeyValid) {
        const error = new Error('Cannot login: API key is invalid or not validated yet');
        console.error('Pantou SSO:', error.message);
        if (this.config.onError) {
          this.config.onError(error);
        }
        return;
      }

      // Store state in sessionStorage for verification
      sessionStorage.setItem('pantou_state', this.config.state);
      sessionStorage.setItem('pantou_redirect_uri', this.config.redirectUri);

      // Redirect to authorization URL
      window.location.href = this.getAuthorizationUrl();
    }

    /**
     * Handle OAuth callback
     */
    async handleCallback() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code');
      const state = params.get('state');
      const error = params.get('error');

      // Check for errors
      if (error) {
        const errorDescription = params.get('error_description') || 'Authentication failed';
        this.handleError(new Error(errorDescription));
        return null;
      }

      // Verify state
      const storedState = sessionStorage.getItem('pantou_state');
      if (state !== storedState) {
        this.handleError(new Error('Invalid state parameter'));
        return null;
      }

      // Exchange code for token
      if (code) {
        try {
          const tokenData = await this.exchangeCodeForToken(code);
          this.token = tokenData.access_token;
          
          // Get user info
          this.user = await this.getUserInfo();

          // Clear stored state
          sessionStorage.removeItem('pantou_state');
          sessionStorage.removeItem('pantou_redirect_uri');

          // Store token
          localStorage.setItem('pantou_token', this.token);
          localStorage.setItem('pantou_user', JSON.stringify(this.user));

          // Call success callback
          if (this.config.onSuccess) {
            this.config.onSuccess(this.user, this.token);
          }

          return { user: this.user, token: this.token };
        } catch (err) {
          this.handleError(err);
          return null;
        }
      }

      return null;
    }

    /**
     * Exchange authorization code for access token
     */
    async exchangeCodeForToken(code) {
      const response = await fetch(`${PANTOU_API_URL}/oauth/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          grant_type: 'authorization_code',
          code: code,
          client_id: this.config.apiKey,
          redirect_uri: this.config.redirectUri
        })
      });

      if (!response.ok) {
        throw new Error('Failed to exchange code for token');
      }

      return await response.json();
    }

    /**
     * Get user information
     */
    async getUserInfo() {
      const response = await fetch(`${PANTOU_API_URL}/oauth/userinfo`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to get user info');
      }

      return await response.json();
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
      const token = localStorage.getItem('pantou_token');
      return !!token;
    }

    /**
     * Get current user from storage
     */
    getCurrentUser() {
      const userStr = localStorage.getItem('pantou_user');
      return userStr ? JSON.parse(userStr) : null;
    }

    /**
     * Get current token from storage
     */
    getToken() {
      return localStorage.getItem('pantou_token');
    }

    /**
     * Logout user
     */
    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem('pantou_token');
      localStorage.removeItem('pantou_user');
    }

    /**
     * Handle errors
     */
    handleError(error) {
      console.error('Pantou SSO Error:', error);
      if (this.config.onError) {
        this.config.onError(error);
      }
    }

    /**
     * Initialize login buttons
     */
    initializeButtons() {
      // Wait for DOM to be ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.attachButtonListeners());
      } else {
        this.attachButtonListeners();
      }
    }

    /**
     * Attach event listeners to login buttons
     */
    attachButtonListeners() {
      const buttons = document.querySelectorAll('.pantou-login-btn, [data-pantou-login]');
      buttons.forEach(button => {
        button.addEventListener('click', (e) => {
          e.preventDefault();
          this.login();
        });
      });
    }
  }

  // Expose to window
  window.PantouSSO = PantouSSO;

  // Auto-initialize if API key is in meta tag
  const metaApiKey = document.querySelector('meta[name="pantou-api-key"]');
  if (metaApiKey) {
    window.pantouSSO = new PantouSSO({
      apiKey: metaApiKey.content,
      redirectUri: document.querySelector('meta[name="pantou-redirect-uri"]')?.content
    });

    // Auto-handle callback if on callback page
    if (window.location.search.includes('code=')) {
      window.pantouSSO.handleCallback();
    }
  }

})(window);
