import { VerifyService } from "../services/verify.service";

export class VerifyUseCase {
  constructor(private verifyService: VerifyService) {}
  async execute(token: string) {
    return this.verifyService.verifyEmail(token);
  }
}
