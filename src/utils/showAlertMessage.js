"use client";
import Swal from "sweetalert2";

const showAlertMessage = async ({message, icon = "info", onOkClick = null}) => {
  const result = await Swal.fire({
    text: message,
    icon: icon, 
    confirmButtonText: "OK",
  });

  if (result.isConfirmed && typeof onOkClick === "function") {
    onOkClick();
  }
};

export default showAlertMessage;
