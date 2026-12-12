
import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
}

export class CreateMemberDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  fullName!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @Matches(/^\+?\d{8,15}$/)
  phone!: string;

  @IsEnum(Gender)
  gender!: Gender;

  @IsDateString({ strict: true })
  dateOfBirth!: string;

  @IsString()
  @Length(1, 255)
  address!: string;
}
