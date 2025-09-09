import { inject, Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { Router, RouterLink } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { Usuario } from '../clases/usuario';

const supabase = createClient(environment.apiUrl, environment.publicAnonKey);
@Injectable({
  providedIn: 'root',
})
export class Auth {
  router = inject(Router);
  // private currentUser: BehaviorSubject<Usuario | boolean> = new BehaviorSubject(null)

  login(username: string, password: string) {
    supabase.auth
      .signInWithPassword({
        email: username,
        password: password,
      })
      .then(({ data, error }) => {
        if (error) {
          console.error('Error:', error.message);
        } else {
          //    this.currentUser.next({ id: data.user.id, email: data.user.email});
          this.router.navigate(['/home']);
        }
      });
  }

  async signOut() {
    await supabase.auth.signOut();
    this.router.navigateByUrl('/', { replaceUrl: true });
  }
}
