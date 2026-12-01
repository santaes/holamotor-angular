import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
export class GoogleCalendarService {
    http;
    apiUrl = '/api/calendar';
    constructor(http) {
        this.http = http;
    }
    authenticate(code) {
        return this.http.post(`${this.apiUrl}/auth`, { code, redirectUri: this.getRedirectUri() }).pipe(catchError(error => {
            console.error('Google auth error:', error.error?.detail || error.error || error);
            return of(null);
        }));
    }
    getEvents() {
        return this.http.get(`${this.apiUrl}/events`, {
            params: { singleEvents: 'true', orderBy: 'startTime' }
        }).pipe(map(response => {
            const events = Array.isArray(response) ? response : response?.items || [];
            const now = Date.now();
            const toTime = (dateTime, date) => {
                const raw = dateTime || date;
                if (!raw)
                    return 0;
                return new Date(dateTime ? raw : raw + 'T00:00:00').getTime();
            };
            const startTime = (e) => toTime(e.start?.dateTime, e.start?.date);
            const endTime = (e) => toTime(e.end?.dateTime, e.end?.date) || startTime(e);
            return [...events].sort((a, b) => {
                const aFuture = endTime(a) >= now;
                const bFuture = endTime(b) >= now;
                if (aFuture !== bFuture)
                    return aFuture ? -1 : 1;
                const diff = startTime(a) - startTime(b);
                return aFuture ? diff : -diff;
            });
        }));
    }
    getEventsForRange(timeMin, timeMax) {
        return this.http.get(`${this.apiUrl}/events`, {
            params: { timeMin, timeMax, singleEvents: 'true', orderBy: 'startTime' }
        }).pipe(map(response => (Array.isArray(response) ? response : response?.items || [])));
    }
    /** Returns true if the server has a valid Google Calendar token, false otherwise. */
    checkConnection() {
        return this.http.get(`${this.apiUrl}/status`).pipe(map(response => !!response?.connected), catchError(() => of(false)));
    }
    createEvent(event) {
        return this.http.post(`${this.apiUrl}/events`, event).pipe(catchError(error => {
            console.error('Google Calendar event error:', error);
            throw error;
        }));
    }
    getAuthUrl() {
        const clientId = environment.googleClientId;
        const redirectUri = encodeURIComponent(this.getRedirectUri());
        const scope = encodeURIComponent('https://www.googleapis.com/auth/calendar');
        return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&access_type=offline&prompt=consent`;
    }
    /** Redirect back to this app's own origin so OAuth works on any host/port. */
    getRedirectUri() {
        return `${window.location.origin}/calendar/callback`;
    }
    static ɵfac = function GoogleCalendarService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || GoogleCalendarService)(i0.ɵɵinject(i1.HttpClient)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: GoogleCalendarService, factory: GoogleCalendarService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(GoogleCalendarService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [{ type: i1.HttpClient }], null); })();
//# sourceMappingURL=google-calendar.service.js.map