"use client";

import React, { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "What are the clinic's opening hours?",
      answer: "Ahmad Dental Clinic is open daily in the evening and closes late at 11:30 PM, making it highly convenient for working professionals and families to visit after office hours."
    },
    {
      question: "Where is Ahmad Dental Clinic located?",
      answer: "We are located at 86 Fateh Sher Rd, 21 Acre scheme Samanabad Town, Lahore, 54000. You can easily find us on Google Maps using the map at the bottom of this page."
    },
    {
      question: "How can I schedule an appointment?",
      answer: "You can book an appointment using our online request form above. After filling it out, you can send the confirmation directly via WhatsApp, or you can call us directly at 0333 4121500."
    },
    {
      question: "Do you offer dental implants and orthodontics (braces)?",
      answer: "Yes, we offer advanced orthodontic treatments (including braces and aligners) and permanent dental implant procedures led by experienced dental professionals."
    },
    {
      question: "Are your treatments painful? What about root canals?",
      answer: "We prioritize patient comfort and use modern local anesthetics and techniques. Most patients report little to no discomfort during routine cleanings, fillings, or even root canal treatments."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-grid">
      {faqs.map((faq, index) => (
        <div 
          key={index} 
          className={`faq-item ${openIndex === index ? "open" : ""}`}
        >
          <div 
            className="faq-question" 
            onClick={() => toggleFaq(index)}
          >
            <span>{faq.question}</span>
            <span className="faq-icon">+</span>
          </div>
          <div 
            className="faq-answer"
            style={{ 
              maxHeight: openIndex === index ? "300px" : "0px",
              transition: "max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
          >
            <div className="faq-answer-inner">
              <p>{faq.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
