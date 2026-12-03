import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator'

export class CreateClienteDto {
    @IsNotEmpty({ message: 'El nombre del cliente es obligatorio' })
    @IsString()
    @MaxLength(100)
    nombre!: string;

    @IsOptional()
    @IsString()
    @MaxLength(20)
    telefono?: string;

    @IsOptional()
    @IsEmail({}, { message: 'El formato del correo no es válido' })
    @MaxLength(100)
    email?: string;
}
