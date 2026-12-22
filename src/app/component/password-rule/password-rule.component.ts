import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-password-rule',
  templateUrl: './password-rule.component.html',
  styleUrls: ['./password-rule.component.scss']
})
export class PasswordRuleComponent implements OnInit {
  @Input() password: string = '';
  constructor() { }

  ngOnInit(): void {
  }

   get passwordRules() {
    return {
      uppercase: /[A-Z]/.test(this.password),
      lowercase: /[a-z]/.test(this.password),
      number: /[0-9]/.test(this.password),
      special: /[^A-Za-z0-9\s]/.test(this.password),
      length: this.password.length >= 8
    };
   }

   get allRulesValid() {
  return Object.values(this.passwordRules).every(value => value);
}

}
