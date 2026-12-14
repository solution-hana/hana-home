import { Box, Grid, GridItem, Separator } from '@chakra-ui/react';

import FooterAbout from './FooterAbout';
import FooterSocial from './FooterSocial';
import FooterSupport from './FooterSupport';
import FooterCompany from './FooterCompany';
import FooterSiteMap from './FooterSiteMap';
import FooterCopyRight from './FooterCopyRight';

export default function Footer() {
  return (
    <Box
      as={'footer'}
      bg={'gray.900'}
      borderTop={'1px solid'}
      borderColor={'gray.800'}
    >
      <Box
        maxW='1280px'
        mx='auto'
        px={{ base: '24px', md: '40px' }}
        pt={{ base: '48px', md: '64px' }}
        pb={{ base: '40px', md: '56px' }}
      >
        <Grid
          templateColumns={{ base: '1fr', md: '1.3fr 0.9fr 0.9fr 1.2fr' }}
          gap={{ base: '40px', lg: '48px' }}
          textAlign={{ base: 'center', md: 'left' }}
        >
          <GridItem display="flex" justifyContent={{ base: 'center', md: 'flex-start' }} alignItems={{ base: 'center', md: 'flex-start' }}>
            <FooterCompany />
          </GridItem>

          <GridItem display="flex" justifyContent={{ base: 'center', md: 'flex-start' }} alignItems={{ base: 'center', md: 'flex-start' }}>
            <FooterAbout />
          </GridItem>

          <GridItem display="flex" justifyContent={{ base: 'center', md: 'flex-start' }} alignItems={{ base: 'center', md: 'flex-start' }}>
            <FooterSocial />
          </GridItem>

          <GridItem display="flex" justifyContent={{ base: 'center', md: 'flex-start' }} alignItems={{ base: 'center', md: 'flex-start' }}>
            <FooterSupport />
          </GridItem>
        </Grid>
      </Box>

      {/* separator */}
      <Box
        maxW='1280px'
        mx='auto'
        px={{ base: '24px', md: '40px' }}
      >
        <Separator borderColor='gray.500' />
      </Box>
      {/* 전체 메뉴 링크 */}
      <FooterSiteMap />
      {/* separator */}
      <Box
        maxW='1280px'
        mx='auto'
        px={{ base: '24px', md: '40px' }}
      >
        <Separator borderColor='gray.500' />
      </Box>
      {/* copyright */}
      <FooterCopyRight />
    </Box>
  );
}