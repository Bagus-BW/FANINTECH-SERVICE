import { RegisterService } from "../services/register.service";
import { type RegisterDto } from "../entities/register.entity";

export class RegisterUseCase {
  constructor(private registerService: RegisterService) {}
  async execute(data: RegisterDto) {
    return this.registerService.register(data);
  }
}
