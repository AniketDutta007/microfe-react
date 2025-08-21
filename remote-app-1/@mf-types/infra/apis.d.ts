
    export type RemoteKeys = 'infra/Header' | 'infra/Footer';
    type PackageType<T> = T extends 'infra/Footer' ? typeof import('infra/Footer') :T extends 'infra/Header' ? typeof import('infra/Header') :any;