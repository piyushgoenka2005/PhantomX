export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-gray-300 mb-6">
            Last updated: January 2025
          </p>
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Acceptance of Terms</h2>
            <p className="text-gray-300 mb-4">
              By accessing and using PhantomX services, you accept and agree to be bound by the terms 
              and provision of this agreement.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Use License</h2>
            <p className="text-gray-300 mb-4">
              Permission is granted to temporarily access PhantomX services for personal, 
              non-commercial transitory viewing only.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Disclaimer</h2>
            <p className="text-gray-300 mb-4">
              The materials on PhantomX are provided on an 'as is' basis. PhantomX makes no warranties, 
              expressed or implied, and hereby disclaim and negate all other warranties.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <p className="text-gray-300">
              If you have any questions about these Terms of Service, please contact us at legal@phantomx.com
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export const metadata = {
  title: 'Terms of Service | PhantomX',
  description: 'PhantomX Terms of Service - Review our terms and conditions for using our platform.',
}
