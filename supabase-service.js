/**
 * ==============================================================================
 * AARAV'S TYPING SPEED TESTER — SUPABASE INTEGRATION ADAPTER (FRONTEND READY)
 * Pure Vanilla JavaScript (ES6+) • Zero External Dependencies
 * ==============================================================================
 *
 * Integration Guide (Next Phase):
 * 1. Include the official Supabase JS CDN in index.html before this script, or
 *    assign an initialized client via `window.AaravBackend.attachClient(client)`.
 * 2. Populate `SUPABASE_CONFIG.url` and `SUPABASE_CONFIG.anonKey` below.
 * 3. Expected Supabase schema:
 *    - profiles: id (uuid PK -> auth.users), username (text unique), created_at
 *    - typing_results: id, user_id (uuid -> auth.users), username (text),
 *      wpm (int), accuracy (int), correct_chars (int), wrong_chars (int),
 *      total_chars (int), duration (int), difficulty (text),
 *      passage_title (text), created_at (timestamptz)
 *    - leaderboard_top_10 (SQL view / RPC): returns ONLY public fields:
 *      username, best_wpm, avg_accuracy, total_tests (no emails or PII).
 */

(function (global) {
  'use strict';

  const SUPABASE_CONFIG = {
    url: '',     // e.g. 'https://your-project-ref.supabase.co'
    anonKey: ''  // e.g. 'your-public-anon-key'
  };

  let supabaseClient = null;

  /**
   * Checks whether a live Supabase client or credentials have been configured.
   * @returns {boolean}
   */
  function isConfigured() {
    if (supabaseClient) return true;
    const hasCreds = Boolean(
      SUPABASE_CONFIG.url &&
      SUPABASE_CONFIG.anonKey &&
      typeof global.supabase !== 'undefined' &&
      typeof global.supabase.createClient === 'function'
    );
    if (hasCreds && !supabaseClient) {
      supabaseClient = global.supabase.createClient(
        SUPABASE_CONFIG.url,
        SUPABASE_CONFIG.anonKey
      );
      return true;
    }
    return false;
  }

  /**
   * Allows external initialization scripts to attach an existing Supabase client.
   * @param {object} client
   */
  function attachClient(client) {
    if (client && typeof client.auth === 'object') {
      supabaseClient = client;
    }
  }

  /**
   * Sanitizes a Supabase user object so only safe display fields leave this layer.
   * Never exposes passwords, tokens, or private metadata to UI views.
   * @param {object|null} rawUser
   * @returns {{ id: string, username: string } | null}
   */
  function sanitizePublicUser(rawUser) {
    if (!rawUser) return null;
    const metaUsername =
      (rawUser.user_metadata && rawUser.user_metadata.username) ||
      rawUser.username ||
      'Typist';
    return {
      id: String(rawUser.id || ''),
      username: String(metaUsername).trim()
    };
  }

  function notConfiguredError(actionLabel) {
    return {
      code: 'BACKEND_NOT_CONFIGURED',
      message: `Supabase is not connected yet. UI is ready, but ${actionLabel} requires a live Supabase project.`
    };
  }

  /**
   * Retrieves the active authenticated session, if Supabase is configured.
   */
  async function getSession() {
    if (!isConfigured()) {
      return { configured: false, user: null, error: null };
    }
    try {
      const { data, error } = await supabaseClient.auth.getSession();
      if (error) {
        return { configured: true, user: null, error };
      }
      const sessionUser = data && data.session ? data.session.user : null;
      return {
        configured: true,
        user: sanitizePublicUser(sessionUser),
        error: null
      };
    } catch (err) {
      return {
        configured: true,
        user: null,
        error: { message: 'Unable to verify session with backend.' }
      };
    }
  }

  /**
   * Registers an auth state listener when Supabase is active.
   * @param {Function} callback
   * @returns {Function} unsubscribe handler
   */
  function onAuthStateChange(callback) {
    if (!isConfigured() || typeof callback !== 'function') {
      return function noop() {};
    }
    const { data } = supabaseClient.auth.onAuthStateChange((_event, session) => {
      const user = session ? sanitizePublicUser(session.user) : null;
      callback(user);
    });
    return () => {
      if (data && data.subscription && typeof data.subscription.unsubscribe === 'function') {
        data.subscription.unsubscribe();
      }
    };
  }

  /**
   * Sign Up with username, email and password.
   * Does not store or fake credentials locally when offline/unconfigured.
   */
  async function signUp({ username, email, password }) {
    const cleanUsername = String(username || '').trim();
    const cleanEmail = String(email || '').trim();

    if (!isConfigured()) {
      return {
        configured: false,
        user: null,
        error: notConfiguredError('creating an account')
      };
    }

    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email: cleanEmail,
        password: String(password || ''),
        options: {
          data: { username: cleanUsername }
        }
      });

      if (error) {
        return { configured: true, user: null, error };
      }

      const safeUser = sanitizePublicUser(data ? data.user : null);

      if (safeUser && safeUser.id) {
        await supabaseClient
          .from('profiles')
          .upsert({ id: safeUser.id, username: cleanUsername }, { onConflict: 'id' });
      }

      return {
        configured: true,
        user: safeUser,
        needsEmailVerification: Boolean(data && data.user && !data.session),
        error: null
      };
    } catch (err) {
      return {
        configured: true,
        user: null,
        error: { message: 'Sign up failed due to a network or server error.' }
      };
    }
  }

  /**
   * Sign In with email and password.
   */
  async function signIn({ email, password }) {
    const cleanEmail = String(email || '').trim();

    if (!isConfigured()) {
      return {
        configured: false,
        user: null,
        error: notConfiguredError('logging in')
      };
    }

    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: cleanEmail,
        password: String(password || '')
      });

      if (error) {
        return { configured: true, user: null, error };
      }

      return {
        configured: true,
        user: sanitizePublicUser(data ? data.user : null),
        error: null
      };
    } catch (err) {
      return {
        configured: true,
        user: null,
        error: { message: 'Login failed due to a network or server error.' }
      };
    }
  }

  /**
   * Sign Out the active user.
   */
  async function signOut() {
    if (!isConfigured()) {
      return { configured: false, error: null };
    }
    try {
      const { error } = await supabaseClient.auth.signOut();
      return { configured: true, error: error || null };
    } catch (err) {
      return { configured: true, error: { message: 'Unable to log out right now.' } };
    }
  }

  /**
   * Saves a completed typing test result for the currently authenticated user.
   */
  async function saveTestResult(payload) {
    if (!isConfigured()) {
      return { configured: false, saved: false, reason: 'BACKEND_NOT_CONFIGURED' };
    }

    const sessionRes = await getSession();
    if (!sessionRes.user) {
      return { configured: true, saved: false, reason: 'UNAUTHENTICATED' };
    }

    try {
      const record = {
        user_id: sessionRes.user.id,
        username: sessionRes.user.username,
        wpm: Number(payload.wpm) || 0,
        accuracy: Number(payload.accuracy) || 0,
        correct_chars: Number(payload.correctChars) || 0,
        wrong_chars: Number(payload.wrongChars) || 0,
        total_chars: Number(payload.totalChars) || 0,
        duration: Number(payload.duration) || 30,
        difficulty: String(payload.difficulty || 'easy'),
        passage_title: String(payload.passageTitle || 'Standard Passage'),
        created_at: payload.createdAt || new Date().toISOString()
      };

      const { error } = await supabaseClient.from('typing_results').insert([record]);
      if (error) {
        return { configured: true, saved: false, reason: 'INSERT_FAILED', error };
      }
      return { configured: true, saved: true };
    } catch (err) {
      return { configured: true, saved: false, reason: 'NETWORK_ERROR' };
    }
  }

  /**
   * Deletes an individual typing test result belonging to the authenticated user.
   * @param {string|number} testId
   */
  async function deleteTestResult(testId) {
    if (!isConfigured()) {
      return {
        configured: false,
        deleted: false,
        error: notConfiguredError('deleting a test record')
      };
    }

    const sessionRes = await getSession();
    if (!sessionRes.user) {
      return {
        configured: true,
        deleted: false,
        error: { message: 'Please log in to delete your test records.' }
      };
    }

    if (testId === undefined || testId === null || testId === '') {
      return {
        configured: true,
        deleted: false,
        error: { message: 'Missing test identifier.' }
      };
    }

    try {
      const { error } = await supabaseClient
        .from('typing_results')
        .delete()
        .eq('id', testId)
        .eq('user_id', sessionRes.user.id);

      if (error) {
        return { configured: true, deleted: false, error };
      }
      return { configured: true, deleted: true, error: null };
    } catch (err) {
      return {
        configured: true,
        deleted: false,
        error: { message: 'Could not delete test record due to a network error.' }
      };
    }
  }

  /**
   * Fetches personal test history and aggregate statistics for the active user.
   */
  async function fetchUserHistory() {
    if (!isConfigured()) {
      return {
        configured: false,
        authenticated: false,
        summary: { bestWpm: null, averageWpm: null, totalTests: 0, averageAccuracy: null },
        tests: [],
        error: null
      };
    }

    const sessionRes = await getSession();
    if (!sessionRes.user) {
      return {
        configured: true,
        authenticated: false,
        summary: { bestWpm: null, averageWpm: null, totalTests: 0, averageAccuracy: null },
        tests: [],
        error: null
      };
    }

    try {
      const { data, error } = await supabaseClient
        .from('typing_results')
        .select('id, wpm, accuracy, duration, difficulty, passage_title, created_at')
        .eq('user_id', sessionRes.user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        return {
          configured: true,
          authenticated: true,
          summary: { bestWpm: null, averageWpm: null, totalTests: 0, averageAccuracy: null },
          tests: [],
          error
        };
      }

      const tests = Array.isArray(data) ? data : [];
      const totalTests = tests.length;

      if (totalTests === 0) {
        return {
          configured: true,
          authenticated: true,
          summary: { bestWpm: 0, averageWpm: 0, totalTests: 0, averageAccuracy: 0 },
          tests: [],
          error: null
        };
      }

      let bestWpm = 0;
      let sumWpm = 0;
      let sumAcc = 0;
      tests.forEach((row) => {
        const wpm = Number(row.wpm) || 0;
        const acc = Number(row.accuracy) || 0;
        if (wpm > bestWpm) bestWpm = wpm;
        sumWpm += wpm;
        sumAcc += acc;
      });

      return {
        configured: true,
        authenticated: true,
        summary: {
          bestWpm,
          averageWpm: Math.round(sumWpm / totalTests),
          totalTests,
          averageAccuracy: Math.round(sumAcc / totalTests)
        },
        tests,
        error: null
      };
    } catch (err) {
      return {
        configured: true,
        authenticated: true,
        summary: { bestWpm: null, averageWpm: null, totalTests: 0, averageAccuracy: null },
        tests: [],
        error: { message: 'Could not load test history.' }
      };
    }
  }

  /**
   * Fetches the top 10 public players ranked by best WPM (usernames only).
   */
  async function fetchLeaderboard(limit = 10) {
    const safeLimit = Math.min(10, Math.max(1, Number(limit) || 10));

    if (!isConfigured()) {
      return {
        configured: false,
        entries: [],
        error: null
      };
    }

    try {
      const { data, error } = await supabaseClient
        .from('leaderboard_top_10')
        .select('username, best_wpm, avg_accuracy, total_tests')
        .order('best_wpm', { ascending: false })
        .limit(safeLimit);

      if (error) {
        return { configured: true, entries: [], error };
      }

      const entries = (Array.isArray(data) ? data : [])
        .map((row) => ({
          username: String(row.username || 'Anonymous'),
          bestWpm: Number(row.best_wpm) || 0,
          avgAccuracy: row.avg_accuracy != null ? Number(row.avg_accuracy) : null,
          totalTests: row.total_tests != null ? Number(row.total_tests) : null
        }))
        .sort((a, b) => b.bestWpm - a.bestWpm)
        .slice(0, safeLimit);

      return { configured: true, entries, error: null };
    } catch (err) {
      return {
        configured: true,
        entries: [],
        error: { message: 'Could not load leaderboard rankings.' }
      };
    }
  }

  global.AaravBackend = {
    SUPABASE_CONFIG,
    isConfigured,
    attachClient,
    getSession,
    onAuthStateChange,
    signUp,
    signIn,
    signOut,
    saveTestResult,
    deleteTestResult,
    fetchUserHistory,
    fetchLeaderboard
  };
})(window);
