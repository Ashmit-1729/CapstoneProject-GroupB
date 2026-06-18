import { render, screen } from "@testing-library/react";
import { ProfilePicUploadModal } from "./ProfilePictureUploadModal";

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");
  return {
    ...actual,
    Modal: ({ open, title, children }: any) =>
      open ? <div><div>{title}</div>{children}</div> : null,
    Tabs: ({ items }: any) => (
      <div>
        {items.map((item: any) => (
          <div key={item.key}><div>{item.label}</div>{item.children}</div>
        ))}
      </div>
    ),
    Upload: ({ children }: any) => <div>{children}</div>,
    Badge: ({ children, count }: any) => <div>{count}{children}</div>,
    Flex: ({ children }: any) => <div>{children}</div>,
    Avatar: ({ "aria-label": ariaLabel, src }: any) => (
      <img alt={ariaLabel} src={src || ""} />
    ),
  };
});

const mockCancel = jest.fn();
const mockSave = jest.fn();

const renderModal = (isOpen = true, currentImage = "https://test.com/avatar.jpg") =>
  render(
    <ProfilePicUploadModal
      isOpen={isOpen}
      currentImage={currentImage}
      onCancel={mockCancel}
      onSave={mockSave}
    />
  );

test("should render modal title", () => {
  renderModal();
  expect(screen.getByText("Update Profile Picture")).toBeInTheDocument();
});

test("should render upload tab", () => {
  renderModal();
  expect(screen.getByText("Upload File")).toBeInTheDocument();
});

test("should render image url tab", () => {
  renderModal();
  expect(screen.getByText("Image URL")).toBeInTheDocument();
});

test("should render image url input", () => {
  renderModal();
  expect(screen.getByPlaceholderText("Paste image web address (https://...)")).toBeInTheDocument();
});

test("should render select image button", () => {
  renderModal();
  expect(screen.getByRole("button", { name: /select local image/i })).toBeInTheDocument();
});

test("should render avatar preview", () => {
  renderModal();
  expect(screen.getByAltText("Current profile picture preview")).toBeInTheDocument();
});

test("should not render modal when closed", () => {
  renderModal(false, "");
  expect(screen.queryByText("Update Profile Picture")).not.toBeInTheDocument();
});