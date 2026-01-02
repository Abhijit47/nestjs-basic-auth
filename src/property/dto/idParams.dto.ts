import { IsString, IsUUID } from 'class-validator';

export class IdParamDto {
  // @IsInt()
  // @IsPositive()
  // id: number;
  @IsString()
  @IsUUID()
  id: string;
}
