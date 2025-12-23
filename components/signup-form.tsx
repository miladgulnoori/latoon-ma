import { signupFormSchema } from '@/schemas/auth-schemas';
import { signupFormType } from '@/types/auth-types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { Chrome, Facebook } from 'lucide-react-native';
import React from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import FormField from './form-field';
import ORSeparator from './or-separator';
import { SocialButton } from './social-button';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Text } from './ui/text';
import { Button } from './ui/button';
import { Icon } from './ui/icon';

const SignupForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<signupFormType>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (formData: signupFormType) => {
    console.log(formData);
  };

  return (
    <Card className="w-full border-border/0 bg-transparent">
      <CardHeader>
        <CardTitle className="text-center text-xl">Welcome Aboard — Let’s Get Started</CardTitle>
      </CardHeader>
      <CardContent className="gap-6">
        <View className="mb-4">
          <FormField
            control={control}
            name={'name'}
            placeholder="Jhon Deo"
            autoComplete="name"
            error={errors.name?.message}
            returnKeyType="next"
          />
          <FormField
            control={control}
            name={'email'}
            placeholder="m@example.com"
            keyboardType="email-address"
            autoComplete="email"
            error={errors.email?.message}
            autoCapitalize="none"
            returnKeyType="next"
          />
          <View className="flex flex-row gap-4">
            <View className="flex-1">
              <FormField
                control={control}
                name={'password'}
                error={errors.password?.message}
                placeholder={'Password'}
                showPasswordIcon={true}
                returnKeyType="next"
              />
            </View>
            <View className="flex-1">
              <FormField
                control={control}
                name={'confirmPassword'}
                error={errors.confirmPassword?.message}
                placeholder={'Confirm Password'}
                showPasswordIcon={true}
                returnKeyType="done"
              />
            </View>
          </View>
        </View>

        <Button className="h-12 w-full" onPress={handleSubmit(onSubmit)}>
          <Text>Sign Up</Text>
        </Button>

        <View className="flex flex-row items-center justify-center gap-2">
          <Text className="text-center text-sm">Already have an account?</Text>
          <Link href={'/login-screen'}>
            <Text className="text-sm underline">Log in</Text>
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
};

export default SignupForm;
