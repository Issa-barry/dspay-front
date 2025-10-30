import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'gradient-background-with-effects',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="overflow-hidden  dark:bg-surface-950 flex gap-8 flex-col lg:flex-row px-6 py-20 md:px-12 lg:px-20">
            <div class="relative overflow-hidden p-12 xl:p-20 flex lg:flex-row flex-col gap-8 bg-primary-950 w-full rounded-2xl lg:min-h-176 xl:min-h-auto">
                <svg width="784" height="338" viewBox="0 0 784 338" fill="none" xmlns="http://www.w3.org/2000/svg" class="absolute bottom-0 -left-60 w-full mix-blend-plus-lighter">
                    <g style="mix-blend-mode: plus-lighter" filter="url(#filter0_f_5458_7262)">
                        <path d="M-42.6028 105.166L108.138 233.969C139.254 260.557 179.464 274.128 220.457 271.877L690.249 246.08" class="stroke-primary-800" stroke-width="33" />
                    </g>
                    <g style="mix-blend-mode: plus-lighter" filter="url(#filter1_f_5458_7262)">
                        <path d="M-76.8425 153.518L73.8979 282.32C105.015 308.908 145.225 322.479 186.217 320.228L656.009 294.431" class="stroke-primary-800" stroke-width="33" />
                    </g>
                    <g style="mix-blend-mode: plus-lighter" filter="url(#filter2_f_5458_7262)">
                        <path d="M-79.4968 201.451L71.2436 330.254C102.36 356.842 142.57 370.413 183.563 368.162L653.355 342.365" class="stroke-primary-800" stroke-width="33" />
                    </g>
                    <g style="mix-blend-mode: plus-lighter" filter="url(#filter3_f_5458_7262)">
                        <path d="M-87.1516 249.385L63.5888 378.187C94.7057 404.776 134.915 418.347 175.908 416.096L645.7 390.298" class="stroke-primary-800" stroke-width="33" />
                    </g>
                    <defs>
                        <filter id="filter0_f_5458_7262" x="-145.365" y="0.604492" width="928.434" height="380.009" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                            <feFlood flood-opacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feGaussianBlur stdDeviation="46" result="effect1_foregroundBlur_5458_7262" />
                        </filter>
                        <filter id="filter1_f_5458_7262" x="-147.605" y="80.9561" width="864.434" height="316.009" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                            <feFlood flood-opacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feGaussianBlur stdDeviation="30" result="effect1_foregroundBlur_5458_7262" />
                        </filter>
                        <filter id="filter2_f_5458_7262" x="-150.259" y="128.89" width="864.434" height="316.009" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                            <feFlood flood-opacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feGaussianBlur stdDeviation="30" result="effect1_foregroundBlur_5458_7262" />
                        </filter>
                        <filter id="filter3_f_5458_7262" x="-157.914" y="176.823" width="864.434" height="316.009" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                            <feFlood flood-opacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feGaussianBlur stdDeviation="30" result="effect1_foregroundBlur_5458_7262" />
                        </filter>
                    </defs>
                </svg>

                <svg width="338" height="340" viewBox="0 0 338 340" fill="none" xmlns="http://www.w3.org/2000/svg" class="absolute -bottom-20 -left-12 w-[17.14rem] lg:w-[21.43rem] h-auto">
                    <g style="mix-blend-mode: screen">
                        <path
                            d="M296.841 95.978L222.159 139.132M40.6372 244.022V222.144V117.856L58.2132 128.004M40.6372 244.022L58.2132 233.882V233.771L149.81 180.887M40.6372 244.022L149.811 307.106V286.824M168.739 170V318.044V297.764V170ZM168.739 170L222.159 139.132M168.739 170L213.8 143.955M279.265 106.118L213.8 143.955M168.668 1L149.811 11.8927L22.3847 85.5M168.668 1L187.525 11.8927L314.951 85.5M168.668 1V1.08725M314.951 85.5L314.913 85.5219M314.951 85.5V85.5862M168.668 339L149.811 328.107L22.3847 254.5V254.457M168.668 339L187.525 328.107L314.951 254.5V254.456M168.668 339V338.913M22.3847 85.5L22.4219 85.5215M22.3847 85.5V85.5438M168.668 170L22.4219 85.5215M168.668 170L169.761 169.368M168.668 170V174.172M315.026 85.4999L296.164 74.6156L168.705 1.06502M315.026 85.4999L315.021 107.277L314.988 254.435L314.951 254.456M315.026 85.4999L169.761 169.368M168.705 1.06502L168.667 1.08683M168.705 1.06502L168.705 1.10864M168.704 338.935L296.163 265.384L315.025 254.5L315.02 232.723L314.988 85.565M168.704 338.935L168.704 338.892M168.704 338.935L168.667 338.913M22.3086 85.4999L22.3462 254.435L22.3847 254.457M22.3086 85.4999L168.629 1.06501L168.667 1.08683M22.3086 85.4999L22.3847 85.5438M314.988 85.565L314.913 85.5219M314.988 85.565L314.951 85.5862M168.667 170L169.761 169.368M168.667 170L168.668 174.172M168.667 170L22.3847 85.5438M260.443 95.239L187.525 53.0938V137.338M260.443 95.239L187.525 137.338M260.443 95.239L278.01 85.0966L168.739 21.956L168.7 21.9785M187.525 137.338L168.673 148.223M76.9635 95.2806L149.811 53.1763V137.339M76.9635 95.2806L149.811 137.339M76.9635 95.2806L59.3964 85.1382L168.668 21.9972M149.811 137.339L168.667 148.226L168.668 148.225M58.2132 128.004V211.996L130.953 170M58.2132 128.004L130.953 170M130.953 170L149.81 180.887M149.811 286.824L76.9635 244.719L149.811 202.661M149.811 286.824V202.661M149.811 202.661L149.81 180.887M187.525 286.906L260.443 244.761L187.525 202.662M187.525 286.906V202.662M187.525 286.906V307.189L296.841 244.022V243.963M187.525 202.662L187.529 180.884M279.265 127.92V212.08L206.381 170M279.265 127.92L206.381 170M279.265 127.92L296.841 117.773V222.227V243.963M206.381 170L187.529 180.884M168.668 21.9972V148.225M168.668 21.9972L168.7 21.9785M168.668 21.9972V1.08725M168.668 148.225L168.673 148.223M168.7 21.9785L168.673 148.223M168.7 21.9785L168.705 1.10864M187.529 180.884L296.841 243.963M169.761 169.368L314.913 85.5219M169.761 169.368L213.8 143.955M314.913 85.5219L168.705 1.10864M168.705 1.10864L168.668 1.08725M168.668 1.08725L168.667 1.08683M168.667 1.08683L22.4219 85.5215M22.4219 85.5215L22.3466 85.565L22.309 254.5L168.63 338.935L168.667 338.913M222.159 139.132L314.951 85.5862M222.159 139.132L213.8 143.955M168.668 174.172L168.704 338.892M168.668 174.172V338.913M168.704 338.892L314.951 254.456M168.704 338.892L168.668 338.913M314.951 254.456V85.5862M22.3847 85.5438V254.457M22.3847 254.457L168.667 338.913M168.667 338.913L168.668 338.913"
                            stroke="url(#paint0_linear_1194_249)"
                            stroke-opacity="0.1"
                            stroke-width="0.5"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M40.6387 244.022L58.2147 233.882V233.771L149.812 180.888M40.6387 244.022L149.812 307.107V286.824M40.6387 244.022V117.856L58.2147 128.003M149.812 286.824L76.9651 244.72L149.812 202.661M149.812 286.824V202.661M149.812 202.661L149.812 180.888M149.812 202.661L149.812 255.778C110.506 247.024 81.1222 211.943 81.1222 170C81.1222 160.788 82.5394 151.908 85.1677 143.565L130.954 170M187.526 286.907L260.444 244.761L187.526 202.662M187.526 286.907V307.189L296.843 244.022V243.963M187.526 286.907V202.662M187.526 202.662L187.531 180.885M187.526 202.662L187.526 255.924C227.166 247.419 256.882 212.18 256.882 170C256.882 160.669 255.428 151.677 252.733 143.239L206.383 170M149.812 180.888L130.954 170M187.531 180.885L296.843 243.963M187.531 180.885L206.383 170M296.843 243.963L296.843 117.773L279.267 127.92M260.445 95.2388L187.527 53.0937V137.338M260.445 95.2388L278.012 85.0965L168.741 21.9558L168.702 21.9783M260.445 95.2388L187.527 137.338M187.527 137.338L168.675 148.222M187.527 137.338L233.792 110.626C217.727 93.1049 194.647 82.1199 169.002 82.1199C143.234 82.1199 120.056 93.2104 103.982 110.878L149.812 137.339M279.267 127.92V212.079L206.383 170M279.267 127.92L206.383 170M168.702 21.9783L168.675 148.222M168.702 21.9783L168.707 1.10879L314.915 85.5221L169.763 169.368M168.675 148.222L168.669 148.225M76.9651 95.2802L149.812 53.1758V137.339M76.9651 95.2802L59.3979 85.1378L168.669 21.9968M76.9651 95.2802L149.812 137.339M149.812 137.339L168.669 148.225M58.2147 128.003V211.996L130.954 170M58.2147 128.003L130.954 170M168.669 21.9968L168.669 148.225M168.669 21.9968L168.67 1.0874L22.4237 85.5217L168.669 169.999M168.669 169.999L168.67 174.172M168.669 169.999L22.3867 85.5434V254.457L168.669 338.913L168.67 174.172M168.669 169.999L169.763 169.368M168.67 174.172L168.706 338.891L314.953 254.456V85.5857L168.741 169.999L213.802 143.955L169.763 169.368"
                            stroke="url(#paint1_linear_1194_249)"
                            stroke-opacity="0.1"
                            stroke-width="0.5"
                            stroke-linejoin="round"
                        />
                    </g>
                    <defs>
                        <linearGradient id="paint0_linear_1194_249" x1="22.0005" y1="266" x2="200" y2="118" gradientUnits="userSpaceOnUse">
                            <stop stop-color="white" />
                            <stop offset="1" stop-color="white" stop-opacity="0" />
                        </linearGradient>
                        <linearGradient id="paint1_linear_1194_249" x1="212.502" y1="301.5" x2="324.002" y2="94.9995" gradientUnits="userSpaceOnUse">
                            <stop stop-color="white" />
                            <stop offset="1" stop-color="white" stop-opacity="0" />
                        </linearGradient>
                    </defs>
                </svg>

                <div class="flex flex-col gap-3 lg:flex-row w-full">
                    <div class="xl:w-1/2 relative z-10 lg:min-h-[28.57rem]">
                        <h2 class="text-4xl md:text-5xl font-bold text-surface-0 max-w-[85%] leading-tight">Now, It's Time to Take Action!</h2>
                        <p class="mt-4 mb-6 text-xl leading-normal text-white/70 max-w-xl">
                            Justo eget magna fermentum iaculis eu non diam phasellus vestibulum. Sed tempus urna et pharetra pharetra massa massa ultricies. Ut faucibus pulvinar elementum integer enim.
                        </p>
                        <div class="flex items-center gap-4 flex-col sm:flex-row w-full max-w-xl">
                            <button
                                class="text-surface-900 text-base font-medium px-6 py-3 bg-surface-0 rounded-full hover:bg-surface-200 ring-0 focus:ring-2 ring-transparent focus:ring-surface-0/40 transition-all sm:w-auto w-full cursor-pointer"
                            >
                                Get Started
                            </button>
                            <button
                                class="text-surface-0 text-base flex items-center gap-3 px-6 py-3 bg-transparent rounded-full border border-surface-0/25 hover:bg-surface-0/10 ring-0 focus:ring-2 ring-transparent focus:ring-surface-0/40 transition-all sm:w-auto w-full cursor-pointer"
                            >
                                <span class="flex-1 font-medium">Learn More</span>
                                <i class="pi pi-arrow-right text-base! leading-none!"></i>
                            </button>
                        </div>
                    </div>
                    <div class="lg:flex hidden lg:w-1/2 absolute -bottom-52 xl:bottom-12 -right-4 md:-right-16 xl:-right-48 h-[28.57rem] justify-end">
                        <img
                            class="max-w-none absolute -top-5 right-7 w-[22.86rem] sm:w-[42.86rem] xl:w-200"
                            src="https://fqjltiegiezfetthbags.supabase.co/storage/v1/render/image/public/block.images/blocks/cta/block-14-grid.png"
                            alt="Image"
                        />
                        <img
                            class="border border-surface-0/10 w-[22.86rem] sm:w-[42.86rem] xl:w-200 absolute top-0 -right-0 max-w-none rounded-lg"
                            src="https://fqjltiegiezfetthbags.supabase.co/storage/v1/render/image/public/block.images/blocks/cta/block-13-image.jfif"
                            alt="Image"
                        />
                    </div>
                </div>
            </div>
        </div>
    `
})
export class GradientBackgroundWithEffects {}
