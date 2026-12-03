
//Ensure the list never changes by adding 'as const'. Export gives the whole array
export const STATUSES = ['pending', 'scheduled', 'out_for_delivery', 'delivered', 'failed'] as const

//Export checks to make sure we're using the correct Statuses
export type Status = (typeof STATUSES)[number]

