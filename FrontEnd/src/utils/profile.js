import { isHttpUrl } from "./applicationForm.js";

const PICTURE_SIZE = 256;

export const validateProfile = ({
  firstName,
  lastName,
  phoneNumber,
  linkedInUrl,
}) => {
  const errors = {};
  if (!firstName.trim()) errors.firstName = "Enter your first name.";
  if (!lastName.trim()) errors.lastName = "Enter your last name.";
  if (phoneNumber.trim() && !/^\+?[\d\s().-]{7,20}$/.test(phoneNumber.trim())) {
    errors.phoneNumber = "Enter a valid phone number, such as +91 98765 43210.";
  }
  if (linkedInUrl.trim() && !isHttpUrl(linkedInUrl.trim())) {
    errors.linkedInUrl = "Enter a full link starting with https://.";
  }
  return errors;
};

export const resizePicture = async (file) => {
  const image = await createImageBitmap(file);
  const side = Math.min(image.width, image.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = PICTURE_SIZE;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, PICTURE_SIZE, PICTURE_SIZE);
  context.drawImage(
    image,
    (image.width - side) / 2,
    (image.height - side) / 2,
    side,
    side,
    0,
    0,
    PICTURE_SIZE,
    PICTURE_SIZE,
  );
  return canvas.toDataURL("image/jpeg", 0.85);
};
