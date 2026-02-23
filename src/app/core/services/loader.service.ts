import { computed, Injectable, signal } from "@angular/core";

@Injectable({providedIn: 'root'})
export class LoaderService {
    private _loading = signal(0);
    readonly loading = computed(() => this._loading() > 0);

    show(): void {
        this._loading.update(value => value + 1);
        console.log('LoaderService: show', this._loading());
    }
    hide(): void {this._loading.update(value => Math.max(0, value-1));}
}