import { View } from 'react-native';
import React, { ComponentProps, useState } from 'react';
import { Text } from './ui/text';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Eye, EyeClosed } from 'lucide-react-native';
import { Icon } from './ui/icon';

type FormFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  error?: string;
  placeholder: string;
  label?: string;
  showPasswordIcon?: boolean;
} & ComponentProps<typeof Input>;

function FormField<T extends FieldValues>({
  control,
  name,
  error,
  placeholder,
  label,
  showPasswordIcon,
  ...props
}: FormFieldProps<T>) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value } }) => (
        <View className="gap-2">
          <Label htmlFor={name.toLowerCase()}>{label}</Label>
          <Input
            id={name.toLowerCase()}
            onChangeText={onChange}
            onBlur={onBlur}
            value={value}
            placeholder={placeholder}
            secureTextEntry={showPasswordIcon ? !showPassword : false}
            className="h-12"
            {...props}
          />
          {showPasswordIcon && !!value && (
            <Button
              variant={'ghost'}
              size={'icon'}
              onPress={() => setShowPassword(!showPassword)}
              className="bottom-1 right-0 -mt-12 ml-auto">
              {!showPassword ? <Icon size={16} as={EyeClosed} /> : <Icon size={16} as={Eye} />}
            </Button>
          )}
          {error && <Text className="text-sm text-red-400">{error}</Text>}
        </View>
      )}
    />
  );
}

export default FormField;
