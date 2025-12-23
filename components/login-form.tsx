import { SocialButton } from '@/components/social-button';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { loginFormSchema } from '@/schemas/auth-schemas';
import { loginFormType } from '@/types/auth-types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { Chrome, Facebook } from 'lucide-react-native';
import React from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import FormField from './form-field';
import ORSeparator from './or-separator';
import { Icon } from './ui/icon';

export function SignInForm() {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<loginFormType>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (formData: loginFormType) => {
    console.log(formData);
  };

  return (
    <Card className="w-full border-border/0 bg-transparent">
      <CardHeader>
        <CardTitle className="text-center text-xl">Welcome Back to Latoon</CardTitle>
      </CardHeader>
      <CardContent className="gap-6">
        <View className="mb-4">
          <FormField
            control={control}
            name={'email'}
            placeholder="m@example.com"
            keyboardType="email-address"
            autoComplete="email"
            className="h-12"
            error={errors.email?.message}
            autoCapitalize="none"
            returnKeyType="next"
          />
          <FormField
            control={control}
            name={'password'}
            error={errors.password?.message}
            placeholder={'***********'}
            showPasswordIcon={true}
            returnKeyType="next"
          />
        </View>

        <Button className="h-12 w-full" onPress={handleSubmit(onSubmit)}>
          <Text>Continue</Text>
        </Button>

        <View className="flex flex-row items-center justify-center gap-2">
          <Text className="text-center text-sm">Don&apos;t have an account?</Text>
          <Link href={'/signup-screen'}>
            <Text className="text-sm underline">Sign up</Text>
          </Link>
        </View>

        <ORSeparator />
        <SocialButton
          icon={<Icon as={Chrome} size={20} />}
          label="Continue with Google"
          onPress={() => {}}
        />
        <SocialButton
          icon={<Icon as={Facebook} size={20} />}
          label="Continue with Facebook"
          onPress={() => {}}
        />
      </CardContent>
    </Card>
  );
}
