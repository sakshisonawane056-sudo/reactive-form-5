import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { contries_data } from 'src/app/const/countries';
import { CustomRegex } from 'src/app/const/validation';

import { EmpIdValidator } from 'src/app/validator/empIdValidator';

@Component({
  selector: 'app-reactiveform',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.scss']
})
export class ReactiveformComponent implements OnInit {

  gendersArr : Array<string> =['Male', 'Female', 'Other'];
  contriesArr = contries_data
  signUpForm !: FormGroup
  showPassword = false;
showConfirmPassword = false;

  constructor() { }

  ngOnInit(): void {
    this.createSignUpForm()
    this.isAddressSameHandler()
    this.handlePermanentAdd()
    this.onSkillAdd()
    this.onDependendsAdd()
    this.confirmPasswordHandler()
    this.validateConfirmPassword()
  }

  validateConfirmPassword(){
    const passwordControl = this.signUpForm.get('password');
    const confirmPassControl = this.signUpForm.get('confirmPassword');

    confirmPassControl?.valueChanges
    .subscribe(val =>{
      // console.log(val)
      if(val != passwordControl?.value){
        confirmPassControl.setErrors({
          passwordMissMatch : 'password and confirm password should be same.'
        })
      }else{
        confirmPassControl.setErrors(null)
      }
    })
  }

  confirmPasswordHandler(){
    const passwordControl = this.signUpForm.get('password');
    const confirmPassControl = this.signUpForm.get('confirmPassword');

    passwordControl?.valueChanges
    .subscribe(() => {
      if(passwordControl.valid){
        confirmPassControl?.enable()
      }else{
        confirmPassControl?.disable()
        confirmPassControl?.reset()
      }
    })
  }

  handlePermanentAdd(){
    const isAddSameControl = this.signUpForm.get('isAddressSame');
    const currentAddress = this.signUpForm.get('address')?.get('current');
    const permanentAddress = this.signUpForm.get('address')?.get('permanent')
    isAddSameControl?.valueChanges
    .subscribe(res => {
      if(res){
        const currentAddValue = currentAddress?.value
        permanentAddress?.patchValue(currentAddValue);
        permanentAddress?.disable();
      }else{
        permanentAddress?.reset();
        permanentAddress?.enable();
      }
    })
  }

  isAddressSameHandler(){
    const currentAddress = this.signUpForm.get('address')?.get('current')
    currentAddress?.valueChanges
    .subscribe(res => {
      // console.log("Is Valid", currentAddress.valid)
      if(currentAddress.valid){
        this.signUpForm.get('isAddressSame')?.enable()
      }else{
        this.signUpForm.get('isAddressSame')?.reset()
        this.signUpForm.get('isAddressSame')?.disable()
      }
    })
  }

  createSignUpForm(){
    this.signUpForm = new FormGroup(
      {
        username : new FormControl(null, 
          [
            Validators.required, 
            Validators.minLength(5), 
            Validators.maxLength(12),
            Validators.pattern(CustomRegex.username)
        ]),
        email : new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.email)]),
        empId : new FormControl(null, [Validators.required, EmpIdValidator.inEmpIdValid]),
        gender : new FormControl('Female'),
        address : new FormGroup({
          current : new FormGroup({
            city : new FormControl(null, [Validators.required]),
            state : new FormControl(null, [Validators.required]),
            country : new FormControl('India', [Validators.required]),
            pincode : new FormControl(null, [Validators.required])
          }),
          permanent : new FormGroup({
            city : new FormControl(null, [Validators.required]),
            state : new FormControl(null, [Validators.required]),
            country : new FormControl(null, [Validators.required]),
            pincode : new FormControl(null, [Validators.required])
          })
        }),
        isAddressSame: new FormControl({value:false, disabled:true}),
        skills : new FormArray([]),
        dependends : new FormArray([]),
        password : new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.password)]),
        confirmPassword : new FormControl({value : null, disabled : true})
      }
  )
  }  

  onDependendsAdd(){
    if(this.dependendsArr.valid && this.dependendsArr.length < 3){
      let group = new FormGroup({
          fullName : new FormControl(null, [Validators.required]),
          relationShip : new FormControl(null, [Validators.required]),
          citizenShip : new FormControl("India"),
          isTravlingWithYou : new FormControl(false)
        }) 
        this.dependendsArr.push(group)
    } 
  }

  onDependendsRemove(i : number){
  this.dependendsArr.removeAt(i)
  }

  onSignUp(){
    console.log(this.signUpForm)
    console.log(this.signUpForm.value)
    console.log(this.signUpForm.getRawValue())
  }

  get userName(){
    return this.signUpForm.get('username') as FormControl
  }

  get f(){
    return this.signUpForm.controls
  }

  get skillsArr(){
    return this.signUpForm.get('skills') as FormArray
  }

  get dependendsArr(){
    return this.signUpForm.get('dependends') as FormArray
  }

   onSkillAdd(){
   if(this.skillsArr.valid && this.skillsArr.length < 5){
    let skillControl = new FormControl(null, Validators.required);
    this.skillsArr.push(skillControl)
   }
   }

   onSkillRemove(i : number){
    this.skillsArr.removeAt(i)
   }

  onIsAddChange(eve:Event){
    let val = (eve.target as HTMLInputElement).value
  }

}
