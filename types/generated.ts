export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: Record<string, any>; output: Record<string, any>; }
};

export type Amenity = {
  __typename?: 'Amenity';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type AmenityCreateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
};

export type AmenityManyRelationFilter = {
  every?: InputMaybe<AmenityWhereInput>;
  none?: InputMaybe<AmenityWhereInput>;
  some?: InputMaybe<AmenityWhereInput>;
};

export type AmenityOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
};

export type AmenityRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<AmenityWhereUniqueInput>>;
  create?: InputMaybe<Array<AmenityCreateInput>>;
};

export type AmenityRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<AmenityWhereUniqueInput>>;
  create?: InputMaybe<Array<AmenityCreateInput>>;
  disconnect?: InputMaybe<Array<AmenityWhereUniqueInput>>;
  set?: InputMaybe<Array<AmenityWhereUniqueInput>>;
};

export type AmenityUpdateArgs = {
  data: AmenityUpdateInput;
  where: AmenityWhereUniqueInput;
};

export type AmenityUpdateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
};

export type AmenityWhereInput = {
  AND?: InputMaybe<Array<AmenityWhereInput>>;
  NOT?: InputMaybe<Array<AmenityWhereInput>>;
  OR?: InputMaybe<Array<AmenityWhereInput>>;
  id?: InputMaybe<IDFilter>;
  name?: InputMaybe<StringFilter>;
};

export type AmenityWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type AuthenticatedItem = User;

export type Booking = {
  __typename?: 'Booking';
  balance?: Maybe<Scalars['Float']['output']>;
  checkIn?: Maybe<Scalars['DateTime']['output']>;
  checkOut?: Maybe<Scalars['DateTime']['output']>;
  confirmationNumber?: Maybe<Scalars['String']['output']>;
  guest?: Maybe<Guest>;
  id: Scalars['ID']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  payments?: Maybe<Array<Payment>>;
  paymentsCount?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<BookingStatusType>;
  totalAmount?: Maybe<Scalars['Float']['output']>;
  unit?: Maybe<Unit>;
};


export type BookingpaymentsArgs = {
  cursor?: InputMaybe<PaymentWhereUniqueInput>;
  orderBy?: Array<PaymentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: PaymentWhereInput;
};


export type BookingpaymentsCountArgs = {
  where?: PaymentWhereInput;
};

export type BookingCreateInput = {
  checkIn?: InputMaybe<Scalars['DateTime']['input']>;
  checkOut?: InputMaybe<Scalars['DateTime']['input']>;
  confirmationNumber?: InputMaybe<Scalars['String']['input']>;
  guest?: InputMaybe<GuestRelateToOneForCreateInput>;
  notes?: InputMaybe<Scalars['String']['input']>;
  payments?: InputMaybe<PaymentRelateToManyForCreateInput>;
  status?: InputMaybe<BookingStatusType>;
  totalAmount?: InputMaybe<Scalars['Float']['input']>;
  unit?: InputMaybe<UnitRelateToOneForCreateInput>;
};

export type BookingManyRelationFilter = {
  every?: InputMaybe<BookingWhereInput>;
  none?: InputMaybe<BookingWhereInput>;
  some?: InputMaybe<BookingWhereInput>;
};

export type BookingOrderByInput = {
  checkIn?: InputMaybe<OrderDirection>;
  checkOut?: InputMaybe<OrderDirection>;
  confirmationNumber?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  notes?: InputMaybe<OrderDirection>;
  status?: InputMaybe<OrderDirection>;
  totalAmount?: InputMaybe<OrderDirection>;
};

export type BookingRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<BookingWhereUniqueInput>>;
  create?: InputMaybe<Array<BookingCreateInput>>;
};

export type BookingRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<BookingWhereUniqueInput>>;
  create?: InputMaybe<Array<BookingCreateInput>>;
  disconnect?: InputMaybe<Array<BookingWhereUniqueInput>>;
  set?: InputMaybe<Array<BookingWhereUniqueInput>>;
};

export type BookingRelateToOneForCreateInput = {
  connect?: InputMaybe<BookingWhereUniqueInput>;
  create?: InputMaybe<BookingCreateInput>;
};

export type BookingRelateToOneForUpdateInput = {
  connect?: InputMaybe<BookingWhereUniqueInput>;
  create?: InputMaybe<BookingCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type BookingStatusType =
  | 'active'
  | 'cancelled'
  | 'completed'
  | 'confirmed';

export type BookingStatusTypeNullableFilter = {
  equals?: InputMaybe<BookingStatusType>;
  in?: InputMaybe<Array<BookingStatusType>>;
  not?: InputMaybe<BookingStatusTypeNullableFilter>;
  notIn?: InputMaybe<Array<BookingStatusType>>;
};

export type BookingUpdateArgs = {
  data: BookingUpdateInput;
  where: BookingWhereUniqueInput;
};

export type BookingUpdateInput = {
  checkIn?: InputMaybe<Scalars['DateTime']['input']>;
  checkOut?: InputMaybe<Scalars['DateTime']['input']>;
  confirmationNumber?: InputMaybe<Scalars['String']['input']>;
  guest?: InputMaybe<GuestRelateToOneForUpdateInput>;
  notes?: InputMaybe<Scalars['String']['input']>;
  payments?: InputMaybe<PaymentRelateToManyForUpdateInput>;
  status?: InputMaybe<BookingStatusType>;
  totalAmount?: InputMaybe<Scalars['Float']['input']>;
  unit?: InputMaybe<UnitRelateToOneForUpdateInput>;
};

export type BookingWhereInput = {
  AND?: InputMaybe<Array<BookingWhereInput>>;
  NOT?: InputMaybe<Array<BookingWhereInput>>;
  OR?: InputMaybe<Array<BookingWhereInput>>;
  checkIn?: InputMaybe<DateTimeFilter>;
  checkOut?: InputMaybe<DateTimeFilter>;
  confirmationNumber?: InputMaybe<StringFilter>;
  guest?: InputMaybe<GuestWhereInput>;
  id?: InputMaybe<IDFilter>;
  notes?: InputMaybe<StringFilter>;
  payments?: InputMaybe<PaymentManyRelationFilter>;
  status?: InputMaybe<BookingStatusTypeNullableFilter>;
  totalAmount?: InputMaybe<FloatNullableFilter>;
  unit?: InputMaybe<UnitWhereInput>;
};

export type BookingWhereUniqueInput = {
  confirmationNumber?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type BooleanFilter = {
  equals?: InputMaybe<Scalars['Boolean']['input']>;
  not?: InputMaybe<BooleanFilter>;
};

export type CreateInitialUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
};

export type DateTimeFilter = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  not?: InputMaybe<DateTimeFilter>;
  notIn?: InputMaybe<Array<Scalars['DateTime']['input']>>;
};

export type DateTimeNullableFilter = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  not?: InputMaybe<DateTimeNullableFilter>;
  notIn?: InputMaybe<Array<Scalars['DateTime']['input']>>;
};

export type FloatFilter = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  gt?: InputMaybe<Scalars['Float']['input']>;
  gte?: InputMaybe<Scalars['Float']['input']>;
  in?: InputMaybe<Array<Scalars['Float']['input']>>;
  lt?: InputMaybe<Scalars['Float']['input']>;
  lte?: InputMaybe<Scalars['Float']['input']>;
  not?: InputMaybe<FloatFilter>;
  notIn?: InputMaybe<Array<Scalars['Float']['input']>>;
};

export type FloatNullableFilter = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  gt?: InputMaybe<Scalars['Float']['input']>;
  gte?: InputMaybe<Scalars['Float']['input']>;
  in?: InputMaybe<Array<Scalars['Float']['input']>>;
  lt?: InputMaybe<Scalars['Float']['input']>;
  lte?: InputMaybe<Scalars['Float']['input']>;
  not?: InputMaybe<FloatNullableFilter>;
  notIn?: InputMaybe<Array<Scalars['Float']['input']>>;
};

export type Guest = {
  __typename?: 'Guest';
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
};

export type GuestCreateInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type GuestInteraction = {
  __typename?: 'GuestInteraction';
  booking?: Maybe<Booking>;
  date?: Maybe<Scalars['DateTime']['output']>;
  details?: Maybe<Scalars['String']['output']>;
  guest?: Maybe<Guest>;
  id: Scalars['ID']['output'];
  outcome?: Maybe<Scalars['String']['output']>;
  summary?: Maybe<Scalars['String']['output']>;
  type?: Maybe<GuestInteractionTypeType>;
};

export type GuestInteractionCreateInput = {
  booking?: InputMaybe<BookingRelateToOneForCreateInput>;
  date?: InputMaybe<Scalars['DateTime']['input']>;
  details?: InputMaybe<Scalars['String']['input']>;
  guest?: InputMaybe<GuestRelateToOneForCreateInput>;
  outcome?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<GuestInteractionTypeType>;
};

export type GuestInteractionOrderByInput = {
  date?: InputMaybe<OrderDirection>;
  details?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  outcome?: InputMaybe<OrderDirection>;
  summary?: InputMaybe<OrderDirection>;
  type?: InputMaybe<OrderDirection>;
};

export type GuestInteractionTypeType =
  | 'email'
  | 'in_person'
  | 'note'
  | 'phone';

export type GuestInteractionTypeTypeNullableFilter = {
  equals?: InputMaybe<GuestInteractionTypeType>;
  in?: InputMaybe<Array<GuestInteractionTypeType>>;
  not?: InputMaybe<GuestInteractionTypeTypeNullableFilter>;
  notIn?: InputMaybe<Array<GuestInteractionTypeType>>;
};

export type GuestInteractionUpdateArgs = {
  data: GuestInteractionUpdateInput;
  where: GuestInteractionWhereUniqueInput;
};

export type GuestInteractionUpdateInput = {
  booking?: InputMaybe<BookingRelateToOneForUpdateInput>;
  date?: InputMaybe<Scalars['DateTime']['input']>;
  details?: InputMaybe<Scalars['String']['input']>;
  guest?: InputMaybe<GuestRelateToOneForUpdateInput>;
  outcome?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<GuestInteractionTypeType>;
};

export type GuestInteractionWhereInput = {
  AND?: InputMaybe<Array<GuestInteractionWhereInput>>;
  NOT?: InputMaybe<Array<GuestInteractionWhereInput>>;
  OR?: InputMaybe<Array<GuestInteractionWhereInput>>;
  booking?: InputMaybe<BookingWhereInput>;
  date?: InputMaybe<DateTimeFilter>;
  details?: InputMaybe<StringFilter>;
  guest?: InputMaybe<GuestWhereInput>;
  id?: InputMaybe<IDFilter>;
  outcome?: InputMaybe<StringFilter>;
  summary?: InputMaybe<StringFilter>;
  type?: InputMaybe<GuestInteractionTypeTypeNullableFilter>;
};

export type GuestInteractionWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type GuestOrderByInput = {
  email?: InputMaybe<OrderDirection>;
  firstName?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  lastName?: InputMaybe<OrderDirection>;
  notes?: InputMaybe<OrderDirection>;
  phone?: InputMaybe<OrderDirection>;
};

export type GuestRelateToOneForCreateInput = {
  connect?: InputMaybe<GuestWhereUniqueInput>;
  create?: InputMaybe<GuestCreateInput>;
};

export type GuestRelateToOneForUpdateInput = {
  connect?: InputMaybe<GuestWhereUniqueInput>;
  create?: InputMaybe<GuestCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GuestUpdateArgs = {
  data: GuestUpdateInput;
  where: GuestWhereUniqueInput;
};

export type GuestUpdateInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type GuestWhereInput = {
  AND?: InputMaybe<Array<GuestWhereInput>>;
  NOT?: InputMaybe<Array<GuestWhereInput>>;
  OR?: InputMaybe<Array<GuestWhereInput>>;
  email?: InputMaybe<StringFilter>;
  firstName?: InputMaybe<StringFilter>;
  id?: InputMaybe<IDFilter>;
  lastName?: InputMaybe<StringFilter>;
  notes?: InputMaybe<StringFilter>;
  phone?: InputMaybe<StringFilter>;
};

export type GuestWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type IDFilter = {
  equals?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  not?: InputMaybe<IDFilter>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type IntFilter = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['Int']['input']>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  not?: InputMaybe<IntFilter>;
  notIn?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export type Issue = {
  __typename?: 'Issue';
  booking?: Maybe<Booking>;
  description?: Maybe<Scalars['String']['output']>;
  guest?: Maybe<Guest>;
  id: Scalars['ID']['output'];
  priority?: Maybe<IssuePriorityType>;
  reportedAt?: Maybe<Scalars['DateTime']['output']>;
  resolution?: Maybe<Scalars['String']['output']>;
  resolvedAt?: Maybe<Scalars['DateTime']['output']>;
  status?: Maybe<IssueStatusType>;
  title?: Maybe<Scalars['String']['output']>;
};

export type IssueCreateInput = {
  booking?: InputMaybe<BookingRelateToOneForCreateInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  guest?: InputMaybe<GuestRelateToOneForCreateInput>;
  priority?: InputMaybe<IssuePriorityType>;
  reportedAt?: InputMaybe<Scalars['DateTime']['input']>;
  resolution?: InputMaybe<Scalars['String']['input']>;
  resolvedAt?: InputMaybe<Scalars['DateTime']['input']>;
  status?: InputMaybe<IssueStatusType>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type IssueOrderByInput = {
  description?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  priority?: InputMaybe<OrderDirection>;
  reportedAt?: InputMaybe<OrderDirection>;
  resolution?: InputMaybe<OrderDirection>;
  resolvedAt?: InputMaybe<OrderDirection>;
  status?: InputMaybe<OrderDirection>;
  title?: InputMaybe<OrderDirection>;
};

export type IssuePriorityType =
  | 'high'
  | 'low'
  | 'medium'
  | 'urgent';

export type IssuePriorityTypeNullableFilter = {
  equals?: InputMaybe<IssuePriorityType>;
  in?: InputMaybe<Array<IssuePriorityType>>;
  not?: InputMaybe<IssuePriorityTypeNullableFilter>;
  notIn?: InputMaybe<Array<IssuePriorityType>>;
};

export type IssueStatusType =
  | 'in_progress'
  | 'open'
  | 'resolved';

export type IssueStatusTypeNullableFilter = {
  equals?: InputMaybe<IssueStatusType>;
  in?: InputMaybe<Array<IssueStatusType>>;
  not?: InputMaybe<IssueStatusTypeNullableFilter>;
  notIn?: InputMaybe<Array<IssueStatusType>>;
};

export type IssueUpdateArgs = {
  data: IssueUpdateInput;
  where: IssueWhereUniqueInput;
};

export type IssueUpdateInput = {
  booking?: InputMaybe<BookingRelateToOneForUpdateInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  guest?: InputMaybe<GuestRelateToOneForUpdateInput>;
  priority?: InputMaybe<IssuePriorityType>;
  reportedAt?: InputMaybe<Scalars['DateTime']['input']>;
  resolution?: InputMaybe<Scalars['String']['input']>;
  resolvedAt?: InputMaybe<Scalars['DateTime']['input']>;
  status?: InputMaybe<IssueStatusType>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type IssueWhereInput = {
  AND?: InputMaybe<Array<IssueWhereInput>>;
  NOT?: InputMaybe<Array<IssueWhereInput>>;
  OR?: InputMaybe<Array<IssueWhereInput>>;
  booking?: InputMaybe<BookingWhereInput>;
  description?: InputMaybe<StringFilter>;
  guest?: InputMaybe<GuestWhereInput>;
  id?: InputMaybe<IDFilter>;
  priority?: InputMaybe<IssuePriorityTypeNullableFilter>;
  reportedAt?: InputMaybe<DateTimeNullableFilter>;
  resolution?: InputMaybe<StringFilter>;
  resolvedAt?: InputMaybe<DateTimeNullableFilter>;
  status?: InputMaybe<IssueStatusTypeNullableFilter>;
  title?: InputMaybe<StringFilter>;
};

export type IssueWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type KeystoneAdminMeta = {
  __typename?: 'KeystoneAdminMeta';
  list?: Maybe<KeystoneAdminUIListMeta>;
  lists: Array<KeystoneAdminUIListMeta>;
};


export type KeystoneAdminMetalistArgs = {
  key: Scalars['String']['input'];
};

export type KeystoneAdminUIFieldGroupMeta = {
  __typename?: 'KeystoneAdminUIFieldGroupMeta';
  description?: Maybe<Scalars['String']['output']>;
  fields: Array<KeystoneAdminUIFieldMeta>;
  label: Scalars['String']['output'];
};

export type KeystoneAdminUIFieldMeta = {
  __typename?: 'KeystoneAdminUIFieldMeta';
  createView: KeystoneAdminUIFieldMetaCreateView;
  customViewsIndex?: Maybe<Scalars['Int']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  fieldMeta?: Maybe<Scalars['JSON']['output']>;
  isFilterable: Scalars['Boolean']['output'];
  isNonNull?: Maybe<Array<KeystoneAdminUIFieldMetaIsNonNull>>;
  isOrderable: Scalars['Boolean']['output'];
  itemView?: Maybe<KeystoneAdminUIFieldMetaItemView>;
  label: Scalars['String']['output'];
  listView: KeystoneAdminUIFieldMetaListView;
  path: Scalars['String']['output'];
  search?: Maybe<QueryMode>;
  viewsIndex: Scalars['Int']['output'];
};


export type KeystoneAdminUIFieldMetaitemViewArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type KeystoneAdminUIFieldMetaCreateView = {
  __typename?: 'KeystoneAdminUIFieldMetaCreateView';
  fieldMode: KeystoneAdminUIFieldMetaCreateViewFieldMode;
};

export type KeystoneAdminUIFieldMetaCreateViewFieldMode =
  | 'edit'
  | 'hidden';

export type KeystoneAdminUIFieldMetaIsNonNull =
  | 'create'
  | 'read'
  | 'update';

export type KeystoneAdminUIFieldMetaItemView = {
  __typename?: 'KeystoneAdminUIFieldMetaItemView';
  fieldMode?: Maybe<KeystoneAdminUIFieldMetaItemViewFieldMode>;
  fieldPosition?: Maybe<KeystoneAdminUIFieldMetaItemViewFieldPosition>;
};

export type KeystoneAdminUIFieldMetaItemViewFieldMode =
  | 'edit'
  | 'hidden'
  | 'read';

export type KeystoneAdminUIFieldMetaItemViewFieldPosition =
  | 'form'
  | 'sidebar';

export type KeystoneAdminUIFieldMetaListView = {
  __typename?: 'KeystoneAdminUIFieldMetaListView';
  fieldMode: KeystoneAdminUIFieldMetaListViewFieldMode;
};

export type KeystoneAdminUIFieldMetaListViewFieldMode =
  | 'hidden'
  | 'read';

export type KeystoneAdminUIGraphQL = {
  __typename?: 'KeystoneAdminUIGraphQL';
  names: KeystoneAdminUIGraphQLNames;
};

export type KeystoneAdminUIGraphQLNames = {
  __typename?: 'KeystoneAdminUIGraphQLNames';
  createInputName: Scalars['String']['output'];
  createManyMutationName: Scalars['String']['output'];
  createMutationName: Scalars['String']['output'];
  deleteManyMutationName: Scalars['String']['output'];
  deleteMutationName: Scalars['String']['output'];
  itemQueryName: Scalars['String']['output'];
  listOrderName: Scalars['String']['output'];
  listQueryCountName: Scalars['String']['output'];
  listQueryName: Scalars['String']['output'];
  outputTypeName: Scalars['String']['output'];
  relateToManyForCreateInputName: Scalars['String']['output'];
  relateToManyForUpdateInputName: Scalars['String']['output'];
  relateToOneForCreateInputName: Scalars['String']['output'];
  relateToOneForUpdateInputName: Scalars['String']['output'];
  updateInputName: Scalars['String']['output'];
  updateManyInputName: Scalars['String']['output'];
  updateManyMutationName: Scalars['String']['output'];
  updateMutationName: Scalars['String']['output'];
  whereInputName: Scalars['String']['output'];
  whereUniqueInputName: Scalars['String']['output'];
};

export type KeystoneAdminUIListMeta = {
  __typename?: 'KeystoneAdminUIListMeta';
  description?: Maybe<Scalars['String']['output']>;
  fields: Array<KeystoneAdminUIFieldMeta>;
  graphql: KeystoneAdminUIGraphQL;
  groups: Array<KeystoneAdminUIFieldGroupMeta>;
  hideCreate: Scalars['Boolean']['output'];
  hideDelete: Scalars['Boolean']['output'];
  initialColumns: Array<Scalars['String']['output']>;
  initialSearchFields: Array<Scalars['String']['output']>;
  initialSort?: Maybe<KeystoneAdminUISort>;
  isHidden: Scalars['Boolean']['output'];
  isSingleton: Scalars['Boolean']['output'];
  itemQueryName: Scalars['String']['output'];
  key: Scalars['String']['output'];
  label: Scalars['String']['output'];
  labelField: Scalars['String']['output'];
  listQueryName: Scalars['String']['output'];
  pageSize: Scalars['Int']['output'];
  path: Scalars['String']['output'];
  plural: Scalars['String']['output'];
  singular: Scalars['String']['output'];
};

export type KeystoneAdminUISort = {
  __typename?: 'KeystoneAdminUISort';
  direction: KeystoneAdminUISortDirection;
  field: Scalars['String']['output'];
};

export type KeystoneAdminUISortDirection =
  | 'ASC'
  | 'DESC';

export type KeystoneMeta = {
  __typename?: 'KeystoneMeta';
  adminMeta: KeystoneAdminMeta;
};

export type Mutation = {
  __typename?: 'Mutation';
  authenticateUserWithPassword?: Maybe<UserAuthenticationWithPasswordResult>;
  createAmenities?: Maybe<Array<Maybe<Amenity>>>;
  createAmenity?: Maybe<Amenity>;
  createBooking?: Maybe<Booking>;
  createBookings?: Maybe<Array<Maybe<Booking>>>;
  createGuest?: Maybe<Guest>;
  createGuestInteraction?: Maybe<GuestInteraction>;
  createGuestInteractions?: Maybe<Array<Maybe<GuestInteraction>>>;
  createGuests?: Maybe<Array<Maybe<Guest>>>;
  createInitialUser: UserAuthenticationWithPasswordSuccess;
  createIssue?: Maybe<Issue>;
  createIssues?: Maybe<Array<Maybe<Issue>>>;
  createPayment?: Maybe<Payment>;
  createPayments?: Maybe<Array<Maybe<Payment>>>;
  createUnit?: Maybe<Unit>;
  createUnits?: Maybe<Array<Maybe<Unit>>>;
  createUser?: Maybe<User>;
  createUsers?: Maybe<Array<Maybe<User>>>;
  deleteAmenities?: Maybe<Array<Maybe<Amenity>>>;
  deleteAmenity?: Maybe<Amenity>;
  deleteBooking?: Maybe<Booking>;
  deleteBookings?: Maybe<Array<Maybe<Booking>>>;
  deleteGuest?: Maybe<Guest>;
  deleteGuestInteraction?: Maybe<GuestInteraction>;
  deleteGuestInteractions?: Maybe<Array<Maybe<GuestInteraction>>>;
  deleteGuests?: Maybe<Array<Maybe<Guest>>>;
  deleteIssue?: Maybe<Issue>;
  deleteIssues?: Maybe<Array<Maybe<Issue>>>;
  deletePayment?: Maybe<Payment>;
  deletePayments?: Maybe<Array<Maybe<Payment>>>;
  deleteUnit?: Maybe<Unit>;
  deleteUnits?: Maybe<Array<Maybe<Unit>>>;
  deleteUser?: Maybe<User>;
  deleteUsers?: Maybe<Array<Maybe<User>>>;
  endSession: Scalars['Boolean']['output'];
  updateAmenities?: Maybe<Array<Maybe<Amenity>>>;
  updateAmenity?: Maybe<Amenity>;
  updateBooking?: Maybe<Booking>;
  updateBookings?: Maybe<Array<Maybe<Booking>>>;
  updateGuest?: Maybe<Guest>;
  updateGuestInteraction?: Maybe<GuestInteraction>;
  updateGuestInteractions?: Maybe<Array<Maybe<GuestInteraction>>>;
  updateGuests?: Maybe<Array<Maybe<Guest>>>;
  updateIssue?: Maybe<Issue>;
  updateIssues?: Maybe<Array<Maybe<Issue>>>;
  updatePayment?: Maybe<Payment>;
  updatePayments?: Maybe<Array<Maybe<Payment>>>;
  updateUnit?: Maybe<Unit>;
  updateUnits?: Maybe<Array<Maybe<Unit>>>;
  updateUser?: Maybe<User>;
  updateUsers?: Maybe<Array<Maybe<User>>>;
};


export type MutationauthenticateUserWithPasswordArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationcreateAmenitiesArgs = {
  data: Array<AmenityCreateInput>;
};


export type MutationcreateAmenityArgs = {
  data: AmenityCreateInput;
};


export type MutationcreateBookingArgs = {
  data: BookingCreateInput;
};


export type MutationcreateBookingsArgs = {
  data: Array<BookingCreateInput>;
};


export type MutationcreateGuestArgs = {
  data: GuestCreateInput;
};


export type MutationcreateGuestInteractionArgs = {
  data: GuestInteractionCreateInput;
};


export type MutationcreateGuestInteractionsArgs = {
  data: Array<GuestInteractionCreateInput>;
};


export type MutationcreateGuestsArgs = {
  data: Array<GuestCreateInput>;
};


export type MutationcreateInitialUserArgs = {
  data: CreateInitialUserInput;
};


export type MutationcreateIssueArgs = {
  data: IssueCreateInput;
};


export type MutationcreateIssuesArgs = {
  data: Array<IssueCreateInput>;
};


export type MutationcreatePaymentArgs = {
  data: PaymentCreateInput;
};


export type MutationcreatePaymentsArgs = {
  data: Array<PaymentCreateInput>;
};


export type MutationcreateUnitArgs = {
  data: UnitCreateInput;
};


export type MutationcreateUnitsArgs = {
  data: Array<UnitCreateInput>;
};


export type MutationcreateUserArgs = {
  data: UserCreateInput;
};


export type MutationcreateUsersArgs = {
  data: Array<UserCreateInput>;
};


export type MutationdeleteAmenitiesArgs = {
  where: Array<AmenityWhereUniqueInput>;
};


export type MutationdeleteAmenityArgs = {
  where: AmenityWhereUniqueInput;
};


export type MutationdeleteBookingArgs = {
  where: BookingWhereUniqueInput;
};


export type MutationdeleteBookingsArgs = {
  where: Array<BookingWhereUniqueInput>;
};


export type MutationdeleteGuestArgs = {
  where: GuestWhereUniqueInput;
};


export type MutationdeleteGuestInteractionArgs = {
  where: GuestInteractionWhereUniqueInput;
};


export type MutationdeleteGuestInteractionsArgs = {
  where: Array<GuestInteractionWhereUniqueInput>;
};


export type MutationdeleteGuestsArgs = {
  where: Array<GuestWhereUniqueInput>;
};


export type MutationdeleteIssueArgs = {
  where: IssueWhereUniqueInput;
};


export type MutationdeleteIssuesArgs = {
  where: Array<IssueWhereUniqueInput>;
};


export type MutationdeletePaymentArgs = {
  where: PaymentWhereUniqueInput;
};


export type MutationdeletePaymentsArgs = {
  where: Array<PaymentWhereUniqueInput>;
};


export type MutationdeleteUnitArgs = {
  where: UnitWhereUniqueInput;
};


export type MutationdeleteUnitsArgs = {
  where: Array<UnitWhereUniqueInput>;
};


export type MutationdeleteUserArgs = {
  where: UserWhereUniqueInput;
};


export type MutationdeleteUsersArgs = {
  where: Array<UserWhereUniqueInput>;
};


export type MutationupdateAmenitiesArgs = {
  data: Array<AmenityUpdateArgs>;
};


export type MutationupdateAmenityArgs = {
  data: AmenityUpdateInput;
  where: AmenityWhereUniqueInput;
};


export type MutationupdateBookingArgs = {
  data: BookingUpdateInput;
  where: BookingWhereUniqueInput;
};


export type MutationupdateBookingsArgs = {
  data: Array<BookingUpdateArgs>;
};


export type MutationupdateGuestArgs = {
  data: GuestUpdateInput;
  where: GuestWhereUniqueInput;
};


export type MutationupdateGuestInteractionArgs = {
  data: GuestInteractionUpdateInput;
  where: GuestInteractionWhereUniqueInput;
};


export type MutationupdateGuestInteractionsArgs = {
  data: Array<GuestInteractionUpdateArgs>;
};


export type MutationupdateGuestsArgs = {
  data: Array<GuestUpdateArgs>;
};


export type MutationupdateIssueArgs = {
  data: IssueUpdateInput;
  where: IssueWhereUniqueInput;
};


export type MutationupdateIssuesArgs = {
  data: Array<IssueUpdateArgs>;
};


export type MutationupdatePaymentArgs = {
  data: PaymentUpdateInput;
  where: PaymentWhereUniqueInput;
};


export type MutationupdatePaymentsArgs = {
  data: Array<PaymentUpdateArgs>;
};


export type MutationupdateUnitArgs = {
  data: UnitUpdateInput;
  where: UnitWhereUniqueInput;
};


export type MutationupdateUnitsArgs = {
  data: Array<UnitUpdateArgs>;
};


export type MutationupdateUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};


export type MutationupdateUsersArgs = {
  data: Array<UserUpdateArgs>;
};

export type NestedStringFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  not?: InputMaybe<NestedStringFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type OrderDirection =
  | 'asc'
  | 'desc';

export type PasswordState = {
  __typename?: 'PasswordState';
  isSet: Scalars['Boolean']['output'];
};

export type Payment = {
  __typename?: 'Payment';
  amount?: Maybe<Scalars['Float']['output']>;
  booking?: Maybe<Booking>;
  confirmationNumber?: Maybe<Scalars['String']['output']>;
  guest?: Maybe<Guest>;
  id: Scalars['ID']['output'];
  paymentDate?: Maybe<Scalars['DateTime']['output']>;
  status?: Maybe<PaymentStatusType>;
  stripePaymentId?: Maybe<Scalars['String']['output']>;
};

export type PaymentCreateInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  booking?: InputMaybe<BookingRelateToOneForCreateInput>;
  confirmationNumber?: InputMaybe<Scalars['String']['input']>;
  guest?: InputMaybe<GuestRelateToOneForCreateInput>;
  paymentDate?: InputMaybe<Scalars['DateTime']['input']>;
  status?: InputMaybe<PaymentStatusType>;
  stripePaymentId?: InputMaybe<Scalars['String']['input']>;
};

export type PaymentManyRelationFilter = {
  every?: InputMaybe<PaymentWhereInput>;
  none?: InputMaybe<PaymentWhereInput>;
  some?: InputMaybe<PaymentWhereInput>;
};

export type PaymentOrderByInput = {
  amount?: InputMaybe<OrderDirection>;
  confirmationNumber?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  paymentDate?: InputMaybe<OrderDirection>;
  status?: InputMaybe<OrderDirection>;
  stripePaymentId?: InputMaybe<OrderDirection>;
};

export type PaymentRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<PaymentWhereUniqueInput>>;
  create?: InputMaybe<Array<PaymentCreateInput>>;
};

export type PaymentRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<PaymentWhereUniqueInput>>;
  create?: InputMaybe<Array<PaymentCreateInput>>;
  disconnect?: InputMaybe<Array<PaymentWhereUniqueInput>>;
  set?: InputMaybe<Array<PaymentWhereUniqueInput>>;
};

export type PaymentStatusType =
  | 'completed'
  | 'failed'
  | 'no_payment'
  | 'refunded';

export type PaymentStatusTypeNullableFilter = {
  equals?: InputMaybe<PaymentStatusType>;
  in?: InputMaybe<Array<PaymentStatusType>>;
  not?: InputMaybe<PaymentStatusTypeNullableFilter>;
  notIn?: InputMaybe<Array<PaymentStatusType>>;
};

export type PaymentUpdateArgs = {
  data: PaymentUpdateInput;
  where: PaymentWhereUniqueInput;
};

export type PaymentUpdateInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  booking?: InputMaybe<BookingRelateToOneForUpdateInput>;
  confirmationNumber?: InputMaybe<Scalars['String']['input']>;
  guest?: InputMaybe<GuestRelateToOneForUpdateInput>;
  paymentDate?: InputMaybe<Scalars['DateTime']['input']>;
  status?: InputMaybe<PaymentStatusType>;
  stripePaymentId?: InputMaybe<Scalars['String']['input']>;
};

export type PaymentWhereInput = {
  AND?: InputMaybe<Array<PaymentWhereInput>>;
  NOT?: InputMaybe<Array<PaymentWhereInput>>;
  OR?: InputMaybe<Array<PaymentWhereInput>>;
  amount?: InputMaybe<FloatNullableFilter>;
  booking?: InputMaybe<BookingWhereInput>;
  confirmationNumber?: InputMaybe<StringFilter>;
  guest?: InputMaybe<GuestWhereInput>;
  id?: InputMaybe<IDFilter>;
  paymentDate?: InputMaybe<DateTimeNullableFilter>;
  status?: InputMaybe<PaymentStatusTypeNullableFilter>;
  stripePaymentId?: InputMaybe<StringFilter>;
};

export type PaymentWhereUniqueInput = {
  confirmationNumber?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Query = {
  __typename?: 'Query';
  amenities?: Maybe<Array<Amenity>>;
  amenitiesCount?: Maybe<Scalars['Int']['output']>;
  amenity?: Maybe<Amenity>;
  authenticatedItem?: Maybe<AuthenticatedItem>;
  booking?: Maybe<Booking>;
  bookings?: Maybe<Array<Booking>>;
  bookingsCount?: Maybe<Scalars['Int']['output']>;
  guest?: Maybe<Guest>;
  guestInteraction?: Maybe<GuestInteraction>;
  guestInteractions?: Maybe<Array<GuestInteraction>>;
  guestInteractionsCount?: Maybe<Scalars['Int']['output']>;
  guests?: Maybe<Array<Guest>>;
  guestsCount?: Maybe<Scalars['Int']['output']>;
  issue?: Maybe<Issue>;
  issues?: Maybe<Array<Issue>>;
  issuesCount?: Maybe<Scalars['Int']['output']>;
  keystone: KeystoneMeta;
  payment?: Maybe<Payment>;
  payments?: Maybe<Array<Payment>>;
  paymentsCount?: Maybe<Scalars['Int']['output']>;
  unit?: Maybe<Unit>;
  units?: Maybe<Array<Unit>>;
  unitsCount?: Maybe<Scalars['Int']['output']>;
  user?: Maybe<User>;
  users?: Maybe<Array<User>>;
  usersCount?: Maybe<Scalars['Int']['output']>;
};


export type QueryamenitiesArgs = {
  cursor?: InputMaybe<AmenityWhereUniqueInput>;
  orderBy?: Array<AmenityOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: AmenityWhereInput;
};


export type QueryamenitiesCountArgs = {
  where?: AmenityWhereInput;
};


export type QueryamenityArgs = {
  where: AmenityWhereUniqueInput;
};


export type QuerybookingArgs = {
  where: BookingWhereUniqueInput;
};


export type QuerybookingsArgs = {
  cursor?: InputMaybe<BookingWhereUniqueInput>;
  orderBy?: Array<BookingOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: BookingWhereInput;
};


export type QuerybookingsCountArgs = {
  where?: BookingWhereInput;
};


export type QueryguestArgs = {
  where: GuestWhereUniqueInput;
};


export type QueryguestInteractionArgs = {
  where: GuestInteractionWhereUniqueInput;
};


export type QueryguestInteractionsArgs = {
  cursor?: InputMaybe<GuestInteractionWhereUniqueInput>;
  orderBy?: Array<GuestInteractionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: GuestInteractionWhereInput;
};


export type QueryguestInteractionsCountArgs = {
  where?: GuestInteractionWhereInput;
};


export type QueryguestsArgs = {
  cursor?: InputMaybe<GuestWhereUniqueInput>;
  orderBy?: Array<GuestOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: GuestWhereInput;
};


export type QueryguestsCountArgs = {
  where?: GuestWhereInput;
};


export type QueryissueArgs = {
  where: IssueWhereUniqueInput;
};


export type QueryissuesArgs = {
  cursor?: InputMaybe<IssueWhereUniqueInput>;
  orderBy?: Array<IssueOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: IssueWhereInput;
};


export type QueryissuesCountArgs = {
  where?: IssueWhereInput;
};


export type QuerypaymentArgs = {
  where: PaymentWhereUniqueInput;
};


export type QuerypaymentsArgs = {
  cursor?: InputMaybe<PaymentWhereUniqueInput>;
  orderBy?: Array<PaymentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: PaymentWhereInput;
};


export type QuerypaymentsCountArgs = {
  where?: PaymentWhereInput;
};


export type QueryunitArgs = {
  where: UnitWhereUniqueInput;
};


export type QueryunitsArgs = {
  cursor?: InputMaybe<UnitWhereUniqueInput>;
  orderBy?: Array<UnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: UnitWhereInput;
};


export type QueryunitsCountArgs = {
  where?: UnitWhereInput;
};


export type QueryuserArgs = {
  where: UserWhereUniqueInput;
};


export type QueryusersArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  orderBy?: Array<UserOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: UserWhereInput;
};


export type QueryusersCountArgs = {
  where?: UserWhereInput;
};

export type QueryMode =
  | 'default'
  | 'insensitive';

export type StringFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  not?: InputMaybe<NestedStringFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type Unit = {
  __typename?: 'Unit';
  amenities?: Maybe<Array<Amenity>>;
  amenitiesCount?: Maybe<Scalars['Int']['output']>;
  bookings?: Maybe<Array<Booking>>;
  bookingsCount?: Maybe<Scalars['Int']['output']>;
  capacity?: Maybe<Scalars['Int']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isReady?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};


export type UnitamenitiesArgs = {
  cursor?: InputMaybe<AmenityWhereUniqueInput>;
  orderBy?: Array<AmenityOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: AmenityWhereInput;
};


export type UnitamenitiesCountArgs = {
  where?: AmenityWhereInput;
};


export type UnitbookingsArgs = {
  cursor?: InputMaybe<BookingWhereUniqueInput>;
  orderBy?: Array<BookingOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: BookingWhereInput;
};


export type UnitbookingsCountArgs = {
  where?: BookingWhereInput;
};

export type UnitCreateInput = {
  amenities?: InputMaybe<AmenityRelateToManyForCreateInput>;
  bookings?: InputMaybe<BookingRelateToManyForCreateInput>;
  capacity?: InputMaybe<Scalars['Int']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isReady?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
};

export type UnitOrderByInput = {
  capacity?: InputMaybe<OrderDirection>;
  description?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  isReady?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
  price?: InputMaybe<OrderDirection>;
};

export type UnitRelateToOneForCreateInput = {
  connect?: InputMaybe<UnitWhereUniqueInput>;
  create?: InputMaybe<UnitCreateInput>;
};

export type UnitRelateToOneForUpdateInput = {
  connect?: InputMaybe<UnitWhereUniqueInput>;
  create?: InputMaybe<UnitCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UnitUpdateArgs = {
  data: UnitUpdateInput;
  where: UnitWhereUniqueInput;
};

export type UnitUpdateInput = {
  amenities?: InputMaybe<AmenityRelateToManyForUpdateInput>;
  bookings?: InputMaybe<BookingRelateToManyForUpdateInput>;
  capacity?: InputMaybe<Scalars['Int']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isReady?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
};

export type UnitWhereInput = {
  AND?: InputMaybe<Array<UnitWhereInput>>;
  NOT?: InputMaybe<Array<UnitWhereInput>>;
  OR?: InputMaybe<Array<UnitWhereInput>>;
  amenities?: InputMaybe<AmenityManyRelationFilter>;
  bookings?: InputMaybe<BookingManyRelationFilter>;
  capacity?: InputMaybe<IntFilter>;
  description?: InputMaybe<StringFilter>;
  id?: InputMaybe<IDFilter>;
  isReady?: InputMaybe<BooleanFilter>;
  name?: InputMaybe<StringFilter>;
  price?: InputMaybe<FloatFilter>;
};

export type UnitWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type User = {
  __typename?: 'User';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  password?: Maybe<PasswordState>;
  role?: Maybe<UserRoleType>;
};

export type UserAuthenticationWithPasswordFailure = {
  __typename?: 'UserAuthenticationWithPasswordFailure';
  message: Scalars['String']['output'];
};

export type UserAuthenticationWithPasswordResult = UserAuthenticationWithPasswordFailure | UserAuthenticationWithPasswordSuccess;

export type UserAuthenticationWithPasswordSuccess = {
  __typename?: 'UserAuthenticationWithPasswordSuccess';
  item: User;
  sessionToken: Scalars['String']['output'];
};

export type UserCreateInput = {
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<UserRoleType>;
};

export type UserOrderByInput = {
  createdAt?: InputMaybe<OrderDirection>;
  email?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
  role?: InputMaybe<OrderDirection>;
};

export type UserRoleType =
  | 'admin'
  | 'booking_agent';

export type UserRoleTypeNullableFilter = {
  equals?: InputMaybe<UserRoleType>;
  in?: InputMaybe<Array<UserRoleType>>;
  not?: InputMaybe<UserRoleTypeNullableFilter>;
  notIn?: InputMaybe<Array<UserRoleType>>;
};

export type UserUpdateArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type UserUpdateInput = {
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<UserRoleType>;
};

export type UserWhereInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  createdAt?: InputMaybe<DateTimeNullableFilter>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<IDFilter>;
  name?: InputMaybe<StringFilter>;
  role?: InputMaybe<UserRoleTypeNullableFilter>;
};

export type UserWhereUniqueInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
};
