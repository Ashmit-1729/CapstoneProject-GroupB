import { render, screen, fireEvent } from "@testing-library/react";
import { ProfilePicUploadModal } from "./ProfilePictureUploadModal";

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");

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

  return {
    ...actual,

    Modal: ({ open, title, children }: any) =>
      open ? (
        <div>
          <div>{title}</div>
          {children}
        </div>
      ) : null,

    Tabs: TabsMock,

    Upload: ({ children }: any) => (
      <div>{children}</div>
    ),

    Badge: ({ children, count }: any) => (
      <div>
        {count}
        {children}
      </div>
    ),
  };
});

jest.mock(
  "src/asserts/UI_components/Avatar/avatar.styled",
  () => ({
    StyledAvatar: ({ src }: any) => (
      <img
        alt="profile-avatar"
        src={src || ""}
      />
    ),
  })
);

jest.mock(
  "src/asserts/UI_components/Tabs/tabs.styled",
  () => ({
    StyledTabs: ({ items }: any) => (
      <div>
        {items.map((item: any) => (
          <div key={item.key}>
            <div>{item.label}</div>
            {item.children}
          </div>
        ))}
      </div>
    ),
  })
);

jest.mock(
  "src/asserts/UI_components/Flex/flex.styled",
  () => ({
    StyledFlex: ({ children }: any) => (
      <div>{children}</div>
    ),
  })
);

const mockCancel = jest.fn();
const mockSave = jest.fn();

const renderModal = () =>
  render(
    <ProfilePicUploadModal
      isOpen={true}
      currentImage="https://test.com/avatar.jpg"
      onCancel={mockCancel}
      onSave={mockSave}
    />
  );


test("should render modal title", () => {
  renderModal();

  expect(
    screen.getByText("Update Profile Picture")
  ).toBeInTheDocument();
});

test("should render upload tab", () => {
  renderModal();

  expect(
    screen.getByText("Upload File")
  ).toBeInTheDocument();
});

test("should render image url tab", () => {
  renderModal();

  expect(
    screen.getByText("Image URL")
  ).toBeInTheDocument();
});

test("should render image url input", () => {
  renderModal();

  expect(
    screen.getByPlaceholderText(
      "Paste image web address (https://...)"
    )
  ).toBeInTheDocument();
});

test("should render select image button", () => {
  renderModal();

  expect(
    screen.getByRole("button", {
      name: /select local image/i,
    })
  ).toBeInTheDocument();
});

test("should render avatar preview", () => {
  renderModal();

  expect(
    screen.getByAltText("profile-avatar")
  ).toBeInTheDocument();
});

test("should not render modal when closed", () => {
  render(
    <ProfilePicUploadModal
      isOpen={false}
      currentImage=""
      onCancel={mockCancel}
      onSave={mockSave}
    />
  );

  expect(
    screen.queryByText(
      "Update Profile Picture"
    )
  ).not.toBeInTheDocument();
});