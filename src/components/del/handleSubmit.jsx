// const handleSubmit = (e) => {
  //   e.preventDefault();

  //   console.log("Form Data:", formData);

  //   alert("Message sent successfully!");

  //   setFormData({
  //     name: "",
  //     email: "",
  //     message: "",
  //   });
  // };

  // const handleSubmit = async (e) => { 
  //   e.preventDefault();

  //   try {
  //     await emailjs.send(
  //       "service_4ssip5p", // "YOUR_SERVICE_ID",
  //       "template_j85pnze", // "YOUR_TEMPLATE_ID",
  //       {
  //         name: formData.name,
  //         email: formData.email,
  //         message: formData.message,
  //       },
  //       "0gXiLRDSh7F02GkGM" // "YOUR_PUBLIC_KEY"
  //     );

  //     alert("Message sent successfully!");

  //     setFormData({
  //       name: "",
  //       email: "",
  //       message: "",
  //     });
  //   } catch (error) {
  //     console.error(error);
  //     alert("Failed to send message.");
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loadingToast = toast.loading("Sending message...");

    try {
      await emailjs.send(
        "service_4ssip89",
        "template_j85pnze",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "0gXiLRDSh7F02GkDI"
      );

      toast.dismiss(loadingToast);

      toast.success(
        "Message sent successfully! I'll get back to you soon."
      );

      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {
      console.error(error);

      toast.dismiss(loadingToast);

      toast.error(
        "Failed to send message. Please try again."
      );
    }
  };


  // final

  const handleSubmit = async (e) => {
  e.preventDefault();

  const loadingToast = toast.loading("Sending message...");

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    toast.dismiss(loadingToast);

    toast.success(
      "Message sent successfully! I'll get back to you soon."
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  } catch (error) {
    console.error("EmailJS Error:", error);

    toast.dismiss(loadingToast);

    toast.error(
      "Failed to send message. Please try again."
    );
  }
};