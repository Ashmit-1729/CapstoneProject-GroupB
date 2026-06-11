import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {Profile} from "./index";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock(
  "../ProfilePictureUploadModal/ProfilePictureUploadModal",
  () => ({
    ProfilePicUploadModal: ({ isOpen }: any) =>
      isOpen ? <div>Profile Picture Modal</div> : null,
  })
);


jest.mock("antd", () => {
  const actual = jest.requireActual("antd");

const FormMock = ({ children }: any) => (
  <div>{children}</div>
);

FormMock.Item = ({ children }: any) => (
  <div>{children}</div>
);

FormMock.useForm = () => [
  {
    setFieldsValue: jest.fn(),
    resetFields: jest.fn(),
    getFieldsValue: jest.fn(),
  },
];

  FormMock.Item = ({ children }: any) => (
    <div>{children}</div>
  );

  const TabsMock = ({ items }: any) => (
    <div>
      {items.map((item: any) => (
        <div key={item.key}>
          <div>{item.label}</div>
          {item.children}
        </div>
      ))}
    </div>
  );

  const SelectMock = ({ children }: any) => (
  <select>{children}</select>
);

SelectMock.Option = ({ children }: any) => (
  <option>{children}</option>
);
  return {
    ...actual,
    Form: FormMock,
    Tabs: TabsMock,
    Select: SelectMock,
    Row: ({ children }: any) => <div>{children}</div>,
    Col: ({ children }: any) => <div>{children}</div>,
    Card: ({ children }: any) => <div>{children}</div>,
    Flex: ({ children }: any) => <div>{children}</div>,
    Badge: ({ children }: any) => <div>{children}</div>,
Avatar: ({ children }: any) => <div>{children}</div>,
DatePicker: () => <input />,
  };
});


jest.mock("src/context/appContext", () => ({
  useAppContext: () => ({
    userDetails: {
      user_unique_id: "USR001",
      user_first_name: "John",
      user_middle_name: "A",
      user_last_name: "Doe",
      user_email: "john@example.com",
      user_phone: "9876543210",
      prefix: "+91",
      user_gender: "male",
      user_city: "Mumbai",
      user_state: "Maharashtra",
      user_country: "India",
      user_pincode: "400001",
      user_address: "Test Address",
      user_landmark: "Near Station",
      user_bio: "Software Engineer",
      user_dob: "1995-01-01",
      user_img: null,
    },
    setUserDetails: jest.fn(),
  }),
}));

jest.mock(
  "../ChangePasswordModal/ChangePasswordModal",
  () => ({
    ChangePasswordModal: ({ isOpen }: any) =>
      isOpen ? <div>Password Modal</div> : null,
  })
);

jest.mock(
  "../ProfilePictureUploadModal/ProfilePictureUploadModal",
  () => ({
    ProfilePicUploadModal: ({ isOpen }: any) =>
      isOpen ? <div>Profile Picture Modal</div> : null,
  })
);
const renderProfile = () =>
  render(
    <MemoryRouter>
      <Profile />
    </MemoryRouter>
  );


test("should render user name", () => {
  renderProfile();

  expect(
    screen.getByText("John Doe")
  ).toBeInTheDocument();
});

test("should render edit profile button", () => {
  renderProfile();

  expect(
    screen.getByRole("button", {
      name: /edit profile/i,
    })
  ).toBeInTheDocument();
});

test("should enter edit mode", () => {
  renderProfile();

  fireEvent.click(
    screen.getByRole("button", {
      name: /edit profile/i,
    })
  );

  expect(
    screen.getByRole("button", {
      name: /save profile/i,
    })
  ).toBeInTheDocument();
});

test("should render tabs", () => {
  renderProfile();

  expect(
    screen.getByText("Profile")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Account Settings")
  ).toBeInTheDocument();
});

