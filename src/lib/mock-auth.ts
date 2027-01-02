export interface AuthUser {
  id: number;
  name: string;
  email: string;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors: Record<string, string> | null;
}

export type MockResult<T> =
  | { status: 200 | 201; body: ApiSuccessResponse<T> }
  | { status: 400 | 401 | 409; body: ApiErrorResponse };

export type RegisterMockScenario = "auto" | "201" | "400" | "409";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const EXISTING_MOCK_EMAIL = "habibie@example.com";
export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 150;

export const MOCK_REGISTER_201: ApiSuccessResponse<AuthUser> = {
  success: true,
  message: "Registrasi berhasil",
  data: {
    id: 1,
    name: "Habibie",
    email: "habibie@example.com",
    avatar_url: null,
    created_at: "2026-12-29T09:20:00Z",
    updated_at: "2026-12-29T09:20:00Z",
  },
};

export const MOCK_REGISTER_400: ApiErrorResponse = {
  success: false,
  message: "Data yang dikirim tidak valid",
  errors: {
    email: "Format email tidak valid",
    password: "Password minimal 8 karakter",
  },
};

export const MOCK_REGISTER_409: ApiErrorResponse = {
  success: false,
  message: "Email sudah terdaftar",
  errors: null,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function mockRegister(
  payload: RegisterPayload,
  scenario: RegisterMockScenario = "auto"
): Promise<MockResult<AuthUser>> {
  await wait(700);

  if (scenario === "400") {
    return { status: 400, body: MOCK_REGISTER_400 };
  }

  if (scenario === "409") {
    return { status: 409, body: MOCK_REGISTER_409 };
  }

  if (scenario === "201") {
    const timestamp = "2026-12-29T09:20:00Z";
    return {
      status: 201,
      body: {
        ...MOCK_REGISTER_201,
        data: {
          ...MOCK_REGISTER_201.data,
          name: payload.name.trim() || MOCK_REGISTER_201.data.name,
          email: payload.email.trim() || MOCK_REGISTER_201.data.email,
          created_at: timestamp,
          updated_at: timestamp,
        },
      },
    };
  }

  const fieldErrors: Record<string, string> = {};
  const cleanName = payload.name.trim();
  const cleanEmail = payload.email.trim().toLowerCase();

  if (!cleanName) {
    fieldErrors.name = "Nama wajib diisi";
  } else if (cleanName.length > MAX_NAME_LENGTH) {
    fieldErrors.name = `Nama maksimal ${MAX_NAME_LENGTH} karakter`;
  }

  if (!cleanEmail) {
    fieldErrors.email = "Email wajib diisi";
  } else if (cleanEmail.length > MAX_EMAIL_LENGTH) {
    fieldErrors.email = `Email maksimal ${MAX_EMAIL_LENGTH} karakter`;
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    fieldErrors.email = MOCK_REGISTER_400.errors?.email ?? "Format email tidak valid";
  }

  if (!payload.password) {
    fieldErrors.password = "Password wajib diisi";
  } else if (payload.password.length < 8) {
    fieldErrors.password =
      MOCK_REGISTER_400.errors?.password ?? "Password minimal 8 karakter";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 400,
      body: {
        success: false,
        message: MOCK_REGISTER_400.message,
        errors: fieldErrors,
      },
    };
  }

  if (cleanEmail === EXISTING_MOCK_EMAIL) {
    return { status: 409, body: MOCK_REGISTER_409 };
  }

  return {
    status: 201,
    body: {
      ...MOCK_REGISTER_201,
      data: {
        ...MOCK_REGISTER_201.data,
        name: cleanName,
        email: cleanEmail,
      },
    },
  };
}

export interface LoginUser {
  id: number;
  name: string;
  email: string;
  avatar_url: string | null;
}

export interface LoginData {
  access_token: string;
  user: LoginUser;
}

export type LoginMockScenario = "auto" | "200" | "400" | "401";

export interface LoginPayload {
  email: string;
  password: string;
}

export const MOCK_LOGIN_PASSWORD = "password123";

export const MOCK_LOGIN_200: ApiSuccessResponse<LoginData> = {
  success: true,
  message: "Login berhasil",
  data: {
    access_token: "eyJhbGciOiJIUzI1NiIs...",
    user: {
      id: 1,
      name: "Habibie",
      email: "habibie@example.com",
      avatar_url: null,
    },
  },
};

export const MOCK_LOGIN_400: ApiErrorResponse = {
  success: false,
  message: "Data yang dikirim tidak valid",
  errors: {
    email: "Email wajib diisi",
    password: "Password wajib diisi",
  },
};

export const MOCK_LOGIN_401: ApiErrorResponse = {
  success: false,
  message: "Email atau password salah",
  errors: null,
};

export async function mockLogin(
  payload: LoginPayload,
  scenario: LoginMockScenario = "auto"
): Promise<MockResult<LoginData>> {
  await wait(700);

  if (scenario === "400") {
    return { status: 400, body: MOCK_LOGIN_400 };
  }

  if (scenario === "401") {
    return { status: 401, body: MOCK_LOGIN_401 };
  }

  if (scenario === "200") {
    return {
      status: 200,
      body: {
        ...MOCK_LOGIN_200,
        data: {
          ...MOCK_LOGIN_200.data,
          user: {
            ...MOCK_LOGIN_200.data.user,
            email:
              payload.email.trim().toLowerCase() ||
              MOCK_LOGIN_200.data.user.email,
          },
        },
      },
    };
  }

  const fieldErrors: Record<string, string> = {};
  const cleanEmail = payload.email.trim().toLowerCase();

  if (!cleanEmail) {
    fieldErrors.email = MOCK_LOGIN_400.errors?.email ?? "Email wajib diisi";
  } else if (cleanEmail.length > MAX_EMAIL_LENGTH) {
    fieldErrors.email = `Email maksimal ${MAX_EMAIL_LENGTH} karakter`;
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    fieldErrors.email =
      MOCK_REGISTER_400.errors?.email ?? "Format email tidak valid";
  }

  if (!payload.password) {
    fieldErrors.password =
      MOCK_LOGIN_400.errors?.password ?? "Password wajib diisi";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 400,
      body: {
        success: false,
        message: MOCK_LOGIN_400.message,
        errors: fieldErrors,
      },
    };
  }

  if (
    cleanEmail !== EXISTING_MOCK_EMAIL ||
    payload.password !== MOCK_LOGIN_PASSWORD
  ) {
    return { status: 401, body: MOCK_LOGIN_401 };
  }

  return { status: 200, body: MOCK_LOGIN_200 };
}
