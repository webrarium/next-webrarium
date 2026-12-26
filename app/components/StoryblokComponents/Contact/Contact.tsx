"use client";

import { useForm } from "react-hook-form";
import { sendEmail } from "@/app/utils/send-email";
import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./Contact.module.css";
import Link from "next/link";
import SocialLinks from "@/app/components/Social/SocialLinks";
import { useState, useEffect, useRef } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { useParams } from "next/navigation";
import { TELEGRAM_URL } from "@/app/lib/telegram";
import { goodContact } from "@/app/utils/contact";
import { EMAIL } from "@/app/lib/email";

export type FormData = {
  name: string;
  contact: string;
  message: string;
  honeypot: any;
  token?: string;
};

const TEXT = {
  uk: {
    message: "Що потрібно зробити?",
    messagePh: "Наприклад: щодня вручну створюємо ТТН і копіюємо замовлення в таблицю",
    name: "Як вас звати?",
    contact: "Куди відповісти?",
    contactPh: "Телефон, @telegram або пошта",
    send: "Надіслати задачу",
    sending: "Надсилаємо…",
    note: "Прочитає жива людина. Перша розмова, 30 хвилин, безкоштовна.",
    privacy: "Надсилаючи, ви погоджуєтесь із",
    policy: "політикою приватності",
    errMessage: "Напишіть кілька слів про задачу.",
    errName: "Напишіть, як до вас звертатися.",
    errContact: "Залиште телефон, пошту або Telegram, щоб ми могли відповісти.",
    fail: `Не вдалося надіслати повідомлення. Напишіть нам на ${EMAIL}`,
  },
  en: {
    message: "What do you need done?",
    messagePh: "For example: we create shipping labels by hand and copy orders into a spreadsheet every day",
    name: "What's your name?",
    contact: "Where should we reply?",
    contactPh: "Phone, @telegram or email",
    send: "Send the task",
    sending: "Sending…",
    note: "A real person will read it. The first 30-minute call is free.",
    privacy: "By sending you agree to the",
    policy: "privacy policy",
    errMessage: "Write a few words about the task.",
    errName: "Tell us how to address you.",
    errContact: "Leave a phone, email or Telegram so we can reply.",
    fail: `Could not send the message. Please write to ${EMAIL}`,
  },
};

const Contact = ({ blok }: { blok: any }) => {
  const [submitted, setSubmitted] = useState<string>();
  const [sending, setSending] = useState(false);
  const en = useParams()?.locale === "en";
  const t = en ? TEXT.en : TEXT.uk;
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
  // signed token from the server, issued when the form is shown (the server rejects bots without it)
  const token = useRef<string>();
  const loadToken = () =>
    fetch("/api/mail", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => { token.current = d.token; })
      .catch(() => {});
  useEffect(() => { loadToken(); }, []);

  async function onSubmit(data: FormData) {
    if (data.honeypot) {
      // honeypot field was filled in, likely a spam submission
      console.log("Spam submission detected!");
      return;
    }
    setSending(true);
    try {
      if (!token.current) await loadToken();
      const response = await sendEmail({ ...data, token: token.current });
      if (response === "Email sent") {
        setSubmitted(blok.success_message);
        sendGAEvent("event", "cf_submit", { value: "contact_form_submit" });
        reset();
        loadToken();
      } else {
        setSubmitted(t.fail);
      }
    } catch (error) {
      console.error(error);
      setSubmitted(t.fail);
    } finally {
      setSending(false);
    }
  }
  return (
    <section {...storyblokEditable(blok)} id="contact" data-main-cta>
      <div className="container">
        <h2 className={styles.form_title}>{String(blok.title || "").replace(/!+$/, "")}</h2>
        <div className={styles.form_wrp}>
          <div className={styles.form_left}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className={styles.form}
              id="contact_form"
            >
              <input
                type="text"
                id="honeypot"
                style={{ display: "none" }}
                {...register("honeypot")}
              />
              <div className={styles.field}>
                <label htmlFor="message">{t.message}</label>
                <textarea
                  {...register("message", { validate: (v) => v.trim().length > 1 })}
                  id="message"
                  rows={4}
                  placeholder={t.messagePh}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message ? <small className={styles.error} id="message-error" role="alert">{t.errMessage}</small> : null}
              </div>
              <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name">{t.name}</label>
                <input
                  {...register("name", { validate: (v) => !!v.trim() })}
                  id="name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name ? <small className={styles.error} id="name-error" role="alert">{t.errName}</small> : null}
              </div>
              <div className={styles.field}>
                <label htmlFor="contact">{t.contact}</label>
                <input
                  {...register("contact", { validate: goodContact })}
                  id="contact"
                  type="text"
                  autoComplete="tel"
                  autoCapitalize="none"
                  placeholder={t.contactPh}
                  aria-invalid={!!errors.contact}
                  aria-describedby={errors.contact ? "contact-error" : undefined}
                />
                {errors.contact ? <small className={styles.error} id="contact-error" role="alert">{t.errContact}</small> : null}
              </div>
              </div>
              <div className={styles.submit}>
                <button className={styles.form_submit} type="submit" id="form_submit_btn" disabled={sending}>
                  {sending ? t.sending : t.send}
                </button>
                {submitted ? <small role="status">{submitted}</small> : null}
              </div>
              <p className={styles.note}>
                {t.note} {t.privacy}{" "}
                <a href={en ? "/en/privacy-policy" : "/privacy-policy"} target="_blank" rel="noreferrer">{t.policy}</a>.
              </p>
            </form>
          </div>
          <div className={styles.form_right}>
            <div className={styles.form_right_div}>
              <div>{blok.call_txt}</div>
              <a
                href={`tel:${blok.call_num}`}
                title="Call a mobile number"
                id="call_phone"
              >
                {blok.call_num}
              </a>
            </div>
            <div className={styles.form_right_div}>
              <div>{blok.mail_label}</div>
              <a
                href={`mailto:${EMAIL}`}
                title="Send email"
                id="send_email"
              >
                {EMAIL}
              </a>
            </div>
            <div className={styles.form_right_div}>
              <div>{blok.wa_label}</div>
              <div className={styles.chats}>
              <a href={TELEGRAM_URL} className={styles.wa_btn} target="_blank" rel="noopener" id="contact_tg_btn">
                <span className={styles.tg_icon} aria-hidden />
                Telegram
              </a>
              <Link
                href={blok.wa_link.url}
                className={styles.wa_btn}
                target="_blank"
                id="contact_wa_btn"
                title="WhatsApp Chat"
              >
                <svg
                  width="31"
                  height="32"
                  viewBox="0 0 31 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8.79036 26.5971L8.33413 26.3267L3.60722 27.566L4.86909 22.9591L4.57192 22.4867C3.32165 20.4992 2.66178 18.2018 2.66269 15.8429C2.66529 8.95923 8.26743 3.35925 15.1559 3.35925C18.492 3.36064 21.6271 4.66098 23.985 7.0205C26.3428 9.38046 27.6405 12.517 27.6394 15.8531C27.6368 22.7368 22.0347 28.3377 15.1514 28.3377H15.1465C12.9052 28.3364 10.7074 27.7348 8.79036 26.5971ZM2.13154 23.3513L0 31.1345L7.96538 29.0461C10.1599 30.243 12.6307 30.8738 15.1453 30.8747H15.1517C23.4322 30.8747 30.1733 24.1356 30.1768 15.8543C30.1781 11.8408 28.6165 8.0669 25.78 5.22781C22.9432 2.38867 19.1708 0.824486 15.1517 0.822754C6.86913 0.822754 0.129411 7.56048 0.126206 15.8422C0.125123 18.4893 0.816782 21.0734 2.13154 23.3513ZM10.5519 8.91689C10.8194 8.92789 11.1154 8.9404 11.3967 9.56563C11.5887 9.99261 11.9115 10.7881 12.1691 11.4227C12.3593 11.8915 12.5139 12.2724 12.5538 12.3522C12.6476 12.54 12.7103 12.7593 12.585 13.0098C12.5662 13.0474 12.5488 13.0829 12.5322 13.1168C12.4383 13.3087 12.3692 13.4496 12.21 13.636C12.1473 13.7091 12.0825 13.7879 12.0177 13.8668C11.8884 14.0241 11.7591 14.1813 11.6467 14.2934C11.4585 14.4806 11.2629 14.6839 11.4818 15.0593C11.701 15.4352 12.4544 16.6641 13.5705 17.6592C14.7693 18.728 15.8108 19.1801 16.3398 19.4098C16.4437 19.4549 16.5279 19.4915 16.5896 19.5224C16.965 19.7102 17.1841 19.6789 17.403 19.428C17.6221 19.1776 18.3411 18.3322 18.5914 17.9568C18.8418 17.5809 19.0921 17.6434 19.4363 17.7686C19.7804 17.8939 21.6261 18.8022 22.0016 18.99C22.0746 19.0265 22.143 19.0594 22.2063 19.09C22.4685 19.2165 22.6457 19.302 22.7213 19.428C22.8151 19.5849 22.8151 20.3363 22.5022 21.2128C22.1894 22.0895 20.6565 22.9349 19.9682 22.9974C19.902 23.0034 19.8362 23.0112 19.7686 23.0191C19.1324 23.094 18.3296 23.1885 15.4631 22.0582C11.9371 20.6677 9.61189 17.2218 9.131 16.5092C9.09149 16.4506 9.06443 16.4105 9.05017 16.3915L9.04574 16.3856C8.84251 16.1139 7.51726 14.342 7.51726 12.5088C7.51726 10.7798 8.36712 9.87347 8.75811 9.45651C8.78481 9.42804 8.80937 9.40185 8.83137 9.37784C9.1753 9.00215 9.58202 8.90819 9.83244 8.90819C9.8469 8.90819 9.86136 8.90819 9.87581 8.90818C10.1114 8.90815 10.3456 8.90812 10.5519 8.91689Z"
                    fill="none"
                  />
                </svg>
                WhatsApp
              </Link>
              </div>
            </div>
            <div className={styles.form_right_div}>
              <SocialLinks size="lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
