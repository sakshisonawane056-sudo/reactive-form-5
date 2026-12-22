export class CustomRegex {

  static password = '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9\\s])(?=.{8,}$).*$';

  static onlyText = '[a-zA-Z]*';

  static onlyNums = '[0-9]\\d{3}*';

  static username = '^[a-zA-Z ]*$';

  static email = '^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,100}$';

  static updateEmail =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@(([0-9]{1,3}\.){3}[0-9]{1,3}|(([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}))$/;

}