export const vendorSdk = {
  fetchRecord(reference) {
    if (reference === 'T-1') return { ref_code: 'T-1', nominal_idr: '50000' };
    throw Object.assign(new Error('Record missing in vendor'), { code: 'NO_SUCH_REF' });
  },
};
