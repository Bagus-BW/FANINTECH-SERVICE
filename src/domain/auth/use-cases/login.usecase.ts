import { LoginService } from "../services/login.service";
import { type LoginDto } from "../entities/login.entity";

export class LoginUseCase {
  constructor(private loginService: LoginService) {}
  async execute(data: LoginDto) {
    return this.loginService.login(data);
  }
}