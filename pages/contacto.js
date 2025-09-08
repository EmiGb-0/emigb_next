import { useForm, ValidationError } from '@formspree/react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import Link from 'next/link';

const ContactPage = () => {
  // Replace 'YOUR_FORM_ID' with your actual Formspree form ID
  const [state, handleSubmit] = useForm('YOUR_FORM_ID');

  if (state.succeeded) {
    return (
      <div className="text-center py-16">
        <h1 className="text-3xl font-bold text-green-600">Thanks for your message!</h1>
        <p className="mt-4 text-lg text-gray-700">I'll get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Get in Touch
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          I'm open to new opportunities and collaborations.
        </p>
      </section>

      <div className="max-w-xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-2 text-sm text-red-600" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            ></textarea>
            <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-2 text-sm text-red-600" />
          </div>
          <div>
            <button
              type="submit"
              disabled={state.submitting}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
            >
              {state.submitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>

      <section className="text-center pt-8">
        <h2 className="text-2xl font-bold text-gray-900">Find me on</h2>
        <div className="flex justify-center space-x-6 mt-4">
          <Link href="#" className="text-gray-500 hover:text-gray-900">
            <FaGithub size={32} />
          </Link>
          <Link href="#" className="text-gray-500 hover:text-gray-900">
            <FaLinkedin size={32} />
          </Link>
          <Link href="#" className="text-gray-500 hover:text-gray-900">
            <FaTwitter size={32} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
