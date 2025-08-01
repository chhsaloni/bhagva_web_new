import React from 'react';

const Header = () => {
  return (
    <>
      {/* Fixed White Header Box */}
      <div 
        className="z-50 bg-white border-b border-gray-300"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          width: '100%',
          height: '68px',
          margin: '0 auto'
        }}
      >
        <div className="flex items-center h-full px-4">
          {/* Logo */}
          <img 
            src="src/assets/Bhagva_logo 2.png"
            alt="Bhagya Logo"
            style={{
              width: '150px',
              height: '40px',
              position: 'absolute',
              top: '14px',
              left: '4.7%',
              opacity: 1,
              transform: 'rotate(0deg)'
            }}
          />

          {/* Navigation Container */}
          <div  
            style={{
              width: '48%',
              height: '50px',
              position: 'absolute',
              top: '9px',
              left: '22.3%',
              opacity: 1,
              transform: 'rotate(0deg)',
              display: 'flex',
              alignItems: 'center',
              gap: '28px'
            }}
          >
            {/* Our Store */}
            <a 
              href="#"
              style={{
                width: '57px',
                height: '50px',
                opacity: 1,
                transform: 'rotate(0deg)',
                borderBottomWidth: '3px',
                paddingTop: '16px',
                paddingBottom: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#7D431F',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Our Store
            </a>

            {/* Register as Pandit */}
            <a 
              href="#"
              style={{
                width: '109px',
                height: '47px',
                opacity: 1,
                transform: 'rotate(0deg)',
                borderBottomWidth: '3px',
                paddingTop: '16px',
                paddingBottom: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#7D431F',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Register as Pandit
            </a>

            {/* Reach us */}
            <a 
              href="#"
              style={{
                width: '56px',
                height: '47px',
                opacity: 1,
                transform: 'rotate(0deg)',
                borderBottomWidth: '3px',
                paddingTop: '16px',
                paddingBottom: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#7D431F',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Reach us
            </a>

            {/* Plan your travel */}
            <a 
              href="#"
              style={{
                width: '95px',
                height: '47px',
                opacity: 1,
                transform: 'rotate(0deg)',
                borderBottomWidth: '3px',
                paddingTop: '16px',
                paddingBottom: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#7D431F',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Plan your travel
            </a>

            {/* Partner with us */}
            <a 
              href="#"
              style={{
                width: '90px',
                height: '47px',
                opacity: 1,
                transform: 'rotate(0deg)',
                borderBottomWidth: '3px',
                paddingTop: '16px',
                paddingBottom: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#7D431F',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Partner with us
            </a>

            {/* Pooja Vidhi */}
            <a 
              href="#"
              style={{ width: '68px',height: '47px',opacity: 1,transform: 'rotate(0deg)',
                borderBottomWidth: '3px',
                paddingTop: '16px',
                paddingBottom: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#7D431F',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Pooja Vidhi
            </a>
          </div>
            
          {/* Book Puja */} 
          <button style={{ position: 'absolute', top: '19px', left: '79.8%', width: '138px', height: '32px', backgroundColor: '#FF893C', borderRadius: '20px', padding: '12px', gap: '12px', border: 'none', color: 'white', fontFamily: 'Poppins', fontWeight: 500, fontSize: '12px', lineHeight: '18px', letterSpacing: '0px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Book Pooja</button>
          
          {/* Pofile */}
          <img src="src/assets/avatar.png" alt="Profile" style={{ position: 'absolute', top: '19px', left: '92.9%', width: '32px', height: '32px', opacity: 1, transform: 'rotate(0deg)', borderRadius: '50%', cursor: 'pointer', objectFit: 'cover' }} />
        </div>
      </div>

    </>
  );
};

export default Header;