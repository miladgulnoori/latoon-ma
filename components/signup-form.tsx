import { signupFormSchema } from '@/schemas/auth-schemas';
import { signupFormType } from '@/types/auth-types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { Chrome, Facebook } from 'lucide-react-native';
import React from 'react';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, View } from 'react-native';
import FormField from './form-field';
import ORSeparator from './or-separator';
import { SocialButton } from './social-button';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Text } from './ui/text';
import { Button } from './ui/button';
import { Icon } from './ui/icon';
import { authClient } from '@/lib/auth-client';

const SignupForm = () => {
  const {
    control,
    reset,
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

  const handleSignup = async (formData: signupFormType) => {
    await authClient.signUp.email(formData, {
      onSuccess: () => {
        router.replace('/home');
        reset();
      },
      onError: ({ error }) => console.log(error),
    });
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
            editable={!isSubmitting}
            placeholder="Jhon Deo"
            autoComplete="name"
            error={errors.name?.message}
            returnKeyType="next"
          />
          <FormField
            control={control}
            name={'email'}
            editable={!isSubmitting}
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
                editable={!isSubmitting}
                error={errors.password?.message}
                placeholder={'Password'}
                showPasswordIcon={true}
                returnKeyType="next"
                autoCapitalize="none"
              />
            </View>
            <View className="flex-1">
              <FormField
                control={control}
                name={'confirmPassword'}
                editable={!isSubmitting}
                error={errors.confirmPassword?.message}
                placeholder={'Confirm Password'}
                showPasswordIcon={true}
                returnKeyType="done"
                autoCapitalize="none"
              />
            </View>
          </View>
        </View>

        <Button
          className="h-12 w-full"
          onPress={handleSubmit(handleSignup)}
          disabled={isSubmitting}>
          {isSubmitting && <ActivityIndicator />}
          <Text>Sign Up</Text>
        </Button>

        <View className="flex flex-row items-center justify-center gap-2">
          <Text className="text-center text-sm">Already have an account?</Text>
          <Link href={'/sign-in'}>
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
