import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { usersModel } from './Models/usersModel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  protected readonly title = signal('login');

  // Template switch
  public isLogin: boolean = true;

  // Template-bound input values (because the template uses [value] + (input))
  public email: string = '';
  public password: string = '';
  public regEmail: string = '';
  public usernameReg: string = '';
  public regPassword: string = '';

  public role: usersModel['role'] = 'student';

  // Feedback + view state
  public message: string = '';
  public newuserList: usersModel[] = [];
  public hasValidated: boolean = false;

  public loginAttempted: boolean = false;
  public registerAttempted: boolean = false;

  public loginErrors: { email: string; password: string } = { email: '', password: '' };
  public registerErrors: { email: string; username: string; password: string; role: string } = {
    email: '',
    username: '',
    password: '',
    role: ''
  };

  // Basic validation helpers (matches your original form constraints)
  private isValidEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  private isValidPassword(value: string): boolean {
    const v = value ?? '';
    return v.length >= 5 && v.length <= 8;
  }

  private getEmailError(value: string): string {
    const v = value?.trim() ?? '';
    if (!v) return 'Email is required.';
    if (!this.isValidEmail(v)) return 'Enter a valid email.';
    return '';
  }

  private getPasswordError(value: string): string {
    const v = value ?? '';
    if (!v) return 'Password is required.';
    if (!this.isValidPassword(v)) return 'Password must be 5-8 characters.';
    return '';
  }

  private getUsernameError(value: string): string {
    const v = value?.trim() ?? '';
    if (!v) return 'Username is required.';
    return '';
  }

  private getRoleError(value: string): string {
    if (value !== 'student' && value !== 'instructor') return 'Role is required.';
    return '';
  }

  switchForm(){
    this.isLogin = !this.isLogin;
    this.message = '';

    // Reset UI-bound values + reactive forms
    this.email = '';
    this.password = '';
    this.regEmail = '';
    this.usernameReg = '';
    this.regPassword = '';
    this.role = 'student';

    // Reset validation state
    this.loginAttempted = false;
    this.registerAttempted = false;
    this.loginErrors = { email: '', password: '' };
    this.registerErrors = { email: '', username: '', password: '', role: '' };
  }

  // Login input handlers
  onEmailChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.email = value;
    if (this.loginAttempted) {
      this.loginErrors.email = this.getEmailError(this.email);
    }
  }

  onPasswordChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.password = value;
    if (this.loginAttempted) {
      this.loginErrors.password = this.getPasswordError(this.password);
    }
  }

  // Register input handlers
  onRegEmailChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.regEmail = value;
    if (this.registerAttempted) {
      this.registerErrors.email = this.getEmailError(this.regEmail);
    }
  }

  onUsernameRegChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.usernameReg = value;
    if (this.registerAttempted) {
      this.registerErrors.username = this.getUsernameError(this.usernameReg);
    }
  }

  onRegPasswordChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.regPassword = value;
    if (this.registerAttempted) {
      this.registerErrors.password = this.getPasswordError(this.regPassword);
    }
  }

  onRoleChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value as usersModel['role'];
    this.role = value;
    if (this.registerAttempted) {
      this.registerErrors.role = this.getRoleError(this.role);
    }
  }

  register(){
    this.registerAttempted = true;
    this.registerErrors = { email: '', username: '', password: '', role: '' };
    this.message = '';

    const email = this.regEmail.trim();
    const username = this.usernameReg.trim();
    const password = this.regPassword;

    this.registerErrors.email = this.getEmailError(email);
    this.registerErrors.username = this.getUsernameError(username);
    this.registerErrors.password = this.getPasswordError(password);
    this.registerErrors.role = this.getRoleError(this.role);

    if (
      this.registerErrors.email ||
      this.registerErrors.username ||
      this.registerErrors.password ||
      this.registerErrors.role
    ) {
      return;
    }

    const alreadyExists = this.newuserList.some(u => u.email === email);
    if(alreadyExists){
      this.registerErrors.email = "This email is already registered.";
      return;
    }

    const newUser: usersModel = {
      username,
      email,
      password,
      role: this.role
    };

    this.newuserList.push(newUser);
    this.hasValidated = true;
    this.message = "Registration successful";

    // Clear inputs for the next registration
    this.regEmail = '';
    this.usernameReg = '';
    this.regPassword = '';

    // Clear field errors after success
    this.registerErrors = { email: '', username: '', password: '', role: '' };
  }

  Validate(){
    this.loginAttempted = true;
    this.loginErrors = { email: '', password: '' };
    this.message = '';

    const email = this.email.trim();
    const password = this.password;

    this.loginErrors.email = this.getEmailError(email);
    this.loginErrors.password = this.getPasswordError(password);

    if (this.loginErrors.email || this.loginErrors.password) {
      return;
    }

    const user = this.newuserList.find(u => u.email === email && u.password === password);

    if(!user) {
      this.message = "Invalid credentials";
      return;
    }

    this.message = user.role === 'student' ? 'Logged in as Student' : 'Logged in as Instructor';
  }

}