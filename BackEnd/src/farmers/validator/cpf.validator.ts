import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';
import { cpf as cpfValidator } from 'cpf-cnpj-validator';

export function IsCPF(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isCPF',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: string) {
          const cleanValue = value.replace(/[.-]/g, "");
          return cpfValidator.isValid(cleanValue);
        },
        defaultMessage(args: ValidationArguments) {
          return 'CPF inválido';
        },
      },
    });
  };
}
