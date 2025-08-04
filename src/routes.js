import { element } from 'prop-types'
import React from 'react'


//"homepage": "https://ahulosunday.github.io/ui-client",
const Consumablespharmacy_store_Add = React.lazy(() => import('./pages/pharmacy_store/addConsumales'))
const VisitComplete = React.lazy(() => import('./pages/visits/VisitComplete'))
const Complete = React.lazy(() => import('./pages/patient/complete'))
const OpdTabs = React.lazy(() => import('./pages/patient/opdinformation'))
const addTestcash = React.lazy(() => import('./pages/laboratory/testCash'))
const HistoryTest = React.lazy(() => import('./pages/laboratory/history'))
const HistoryInvestigation  = React.lazy(() => import('./pages/imaging/history'))
const EditInsurance = React.lazy(() => import('./pages/patient/edit-insutance'))
const CsvUploader = React.lazy(() => import('./pages/uploadCsv/uploadcsv'))
const CsvUploaderDiagnosis = React.lazy(() => import('./pages/uploadCsv/upload_diagnosis'))
const load  = React.lazy(() => import('./pages/nursing/load'))
const PharmacyPage  = React.lazy(() => import('./pages/pharmacy_store/pharmacyPage'))
const AntenalVisits = React.lazy(() => import('./pages/hospital-users/antenatalvisit'))
const DrugHistory  = React.lazy(() => import('./pages/inventoryitem/Drughistory'))
const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const Colors = React.lazy(() => import('./views/theme/colors/Colors'))
const Typography = React.lazy(() => import('./views/theme/typography/Typography'))
const NhisDialog = React.lazy(() => import('./pages/nhis/NhisDialog'))
//=========S====================
const ImmunePage = React.lazy(() => import('./pages/immunization/immunePage'))
const SurgeryPage = React.lazy(() => import('./pages/surgery/surgeryPage'))
const BasicEdit = React.lazy(() => import('./pages/patient/edit'))
const RequestResponse = React.lazy(() => import('./pages/pharmacy_store/RequestResponse'))
const ViewRequest  = React.lazy(() => import('./pages/pharmacy_store/viewrequest'))
const Alert = React.lazy(() => import('./pages/alerts/add'))
const AlertUpdate = React.lazy(() => import('./pages/alerts/update'))
const MedPage = React.lazy(() => import('./pages/medical_records/medHome'))
const AdditionalTreatment  = React.lazy(() => import('./pages/nursing/additionalTreatment'))
const At6weeks = React.lazy(() => import('./pages/immunization/at_6_week'))
const At10weeks = React.lazy(() => import('./pages/immunization/at_ten_weeks'))
const At14weeks = React.lazy(() => import('./pages/immunization/at_fourteen_weeks'))
const At6months = React.lazy(() => import('./pages/immunization/at_six_months'))
const At9months = React.lazy(() => import('./pages/immunization/at_nine_months'))
const At1year = React.lazy(() => import('./pages/immunization/at_one_year'))
const At15months = React.lazy(() => import('./pages/immunization/at_fifteen_months'))
const At2years = React.lazy(() => import('./pages/immunization/at_two_years'))
const close = React.lazy(() => import('./pages/immunization/close'))
const immunization = React.lazy(() => import('./pages/immunization/immunization'))
const AtBirth = React.lazy(() => import('./pages/immunization/atbirthlist'))
const Postoperation = React.lazy(() => import('./pages/surgery/post-oparation'))
const Surgery = React.lazy(() => import('./pages/surgery/add'))
const Care_plan  = React.lazy(() => import('./pages/nursing/care_plan'))
const ObservationList = React.lazy(() => import('./pages/nursing/observation'))
const GOPDPage = React.lazy(() => import('./pages/gopd/GODPPage'))
const Discharde = React.lazy(() => import('./pages/nursing/discharge'))
const notes =  React.lazy(() => import('./pages/nursing/nursing-notes')) 
const Admission = React.lazy(() => import('./pages/nursing/admission'))
const NursingPage  = React.lazy(() => import('./pages/nursing/nursePage'))
const NursingHome = React.lazy(() => import('./pages/nursing/nursing'))
const ServiceAdds = React.lazy(() => import('./pages/service/add'))
const ServicesPage = React.lazy(() => import('./pages/service/Servicepage'))
const NhisPage = React.lazy(() => import('./pages/nhis/services'))
const ResultImaging = React.lazy(() => import('./pages/imaging/result'))
const addImage = React.lazy(() => import('./pages/imaging/add'))
const ImagingPage  = React.lazy(() => import('./pages/imaging/imagingPage'))
const doctorHome = React.lazy(() => import('./pages/doctor/doctorPage'))
const Prescription = React.lazy(() => import('./pages/prescription/add'))
const ListPrescription = React.lazy(() => import('./pages/prescription/list'))
const ListDelivery = React.lazy(() => import('./pages/delivery/list'))
const deliveryAdd  = React.lazy(() => import('./pages/delivery/deliveryAdd'))
const Consulting  = React.lazy(() => import('./pages/doctor/consultion'))
const addTest = React.lazy(() => import('./pages/laboratory/add'))
const Phc = React.lazy(() => import('./pages/hospital/list'))
const AddHospital = React.lazy(() => import('./pages/hospital/add'))
const EditHospital = React.lazy(() => import('./pages/hospital/edit'))
const ViewHospital = React.lazy(() => import('./pages/hospital/view'))
const pharmacy_store_List  = React.lazy(() => import('./pages/pharmacy_store/list'))
const pharmacy_store_Add  = React.lazy(() => import('./pages/pharmacy_store/add'))
const ListUsers = React.lazy(() => import('./pages/user/list'))
const ActivateUser  = React.lazy(() => import( './pages/user/ActivateUser'));
const DeactivateUser  = React.lazy(() => import( './pages/user/deactivateUser'));
const ChangeRoleUser  = React.lazy(() => import( './pages/user/change-role'));
const CoyInfo = React.lazy(()=>import('./pages/coy-information/info'));
//==================
const getCodes = React.lazy(() => import( './pages/auth/getCodes'));
const PrintForm = React.lazy(()=> import('./pages/printout'))
const Receipt = React.lazy(()=> import('./components/receipt'))
const GifshipList = React.lazy(() => import('./pages/gifship/listall'));
const  GifshipType  = React.lazy(() => import( './pages/gifship/gifshipType'));
const GifshipEdit  = React.lazy(() => import( './pages/gifship/edit'));
const List  = React.lazy(() => import( './pages/role/list'));
const Add  = React.lazy(() => import( './pages/role/add'));
const Edit  = React.lazy(() => import( './pages/role/edit'));
const ListCountry  = React.lazy(() => import( './pages/country/list'));
const AddCountry  = React.lazy(() => import( './pages/country/add'));
const EditCountry  = React.lazy(() => import( './pages/country/edit'));
const ListStates  = React.lazy(() => import( './pages/states/list'));
const AddStates  = React.lazy(() => import( './pages/states/add'));
const EditStates  = React.lazy(() => import( './pages/states/edit'));
const ListRegion  = React.lazy(() => import( './pages/regions/list'));
const AddRegion  = React.lazy(() => import( './pages/regions/add'));
const EditRegion  = React.lazy(() => import( './pages/regions/edit'));
const ListLga  = React.lazy(() => import( './pages/lga/list'));
const AddLga  = React.lazy(() => import( './pages/lga/add'));
const EditLga  = React.lazy(() => import( './pages/lga/edit'));
//const ListHospital  = React.lazy(() => import( './pages/hospital/list'));
const ListRegister  = React.lazy(() => import( './pages/gforms/list'));
const AddRegister  = React.lazy(() => import( './pages/gforms/add'));
const AddGifshipPackage  = React.lazy(() => import( './pages/gifshipPackage/add'));
const GifshipPackageList  = React.lazy(() => import( './pages/gifshipPackage/list'));
const EditGifshipPackage  = React.lazy(() => import( './pages/gifshipPackage/edit'));
const ListHmo  = React.lazy(() => import( './pages/hmo/list'));
const AddHmo  = React.lazy(() => import( './pages/hmo/add'));
const EditHmo  = React.lazy(() => import( './pages/hmo/edit'));
const EditRegister  = React.lazy(() => import( './pages/gforms/edit'));
const ViewForm  = React.lazy(() => import( './pages/gforms/view'));
//const PrintForm  = React.lazy(() => import( './pages/printout'));
const GeneratePayment  = React.lazy(() => import('./pages/user-rrr/generatePayment'));
const ListRRR  = React.lazy(() => import('./pages/user-rrr/list'));
const ListRRRByUser = React.lazy(() => import( './pages/user-rrr/view-list'));
const Renewal = React.lazy(() => import( './pages/user-rrr/renewal'));

const BulkAdd= React.lazy(() => import( './pages/user-rrr/bulkAdd'));
const NewRegWithTransfer = React.lazy(() => import( './pages/user-rrr/new'));
const ListDependants  = React.lazy(() => import( './pages/user-rrr/dependants'));
const AddUserRRR  = React.lazy(() => import( './pages/user-rrr/add'));
const AssignPermissions  = React.lazy(() => import( './pages/role/assign-permissions'));
const ViewAssignPermissions  = React.lazy(() => import( './pages/role/view'));
const Delete  = React.lazy(() => import('./components/delete'));
const ChartDialog = React.lazy (()=>import('./components/chartofaccountDialog'));
const EditWard  = React.lazy(() => import( './pages/ward/edit'));
const AddWard  = React.lazy(() => import( './pages/ward/add'));
const ListWard  = React.lazy(() => import( './pages/ward/list'));
const ChangePassword  = React.lazy(() => import( './pages/auth/change-password'));
const ChangePort  = React.lazy(() => import( './pages/auth/change-passport'));

const PaymentInfo  = React.lazy(() => import( './pages/paymeninfo'));
const Scanner  = React.lazy(() => import( './pages/auth/scanner'));

//================account type====================
const list_account_type = React.lazy(()=>import('./pages/account_type/list'));
const add_account_type = React.lazy(()=>import('./pages/account_type/add'));
const CustomizedTreeView = React.lazy(()=> import('./pages/chart_of_account/chart_of_account'));
const Bank =React.lazy(()=> import('./pages/bank/bank'));
const Banklist = React.lazy(() => import('./pages/bank/list'));
const AccountList = React.lazy(() => import('./pages/chart_of_account/account'))
const Accountmap = React.lazy(() => import('./pages/mappings/drugs'));
const InvestigationMap = React.lazy(() => import('./pages/mappings/investigation'))
const ServiceMap =React.lazy(() => import('./pages/mappings/services'))
const TestMap =React.lazy(() => import('./pages/mappings/test'))
const Diagnosis_test =React.lazy(() => import('./pages/laboratory/diagnose'))
const ListDrugRemove = React.lazy(() => import('./pages/mappings/drug-remove'))
const InvestigationMapView = React.lazy(() => import('./pages/mappings/investigation-remove'))
const ServiceMapView = React.lazy(() =>import('./pages/mappings/service-remove'))
const TestMapView = React.lazy(() => import('./pages/mappings/test-remove'))
const TestAdd = React.lazy(() => import('./pages/mappings/test-add'))
const ServiceAdd = React.lazy(() => import('./pages/mappings/service_add'))
const InvestigationAdd = React.lazy(() => import('./pages/mappings/investigation-add'))
const DrugAdd = React.lazy(() => import('./pages/mappings/drug-add'))
const addInventories  = React.lazy(() => import('./pages/inventory/add'))
const ListInventories = React.lazy(() => import('./pages/inventory/list'))
const ListMeasurement = React.lazy(() => import('./pages/measurement/list'))
const AddMeasurement = React.lazy(() => import('./pages/measurement/add'))
const ListDosage = React.lazy(() => import('./pages/dosage/list'))
const AddDosage = React.lazy(() => import('./pages/dosage/add'))
const cam = React.lazy(() => import('./pages/patient/webcam'))
const viewtriage = React.lazy(() => import('./pages/visits/viewtriage'))
const viewOne  = React.lazy(() => import('./pages/visits/viewone'))
const Listcomplaint  = React.lazy(() => import('./pages/complaint/list'))
const Addcomplaint  = React.lazy(() => import('./pages/complaint/add'))
const Physical_exam = React.lazy(() => import('./pages/physical_exam/list'))
const AddPhysical_exam = React.lazy(() => import('./pages/physical_exam/add'))
const antenatal_account = React.lazy(() => import('./pages/hospital-users/antenatal_account'))
const antenatal_accountAdd = React.lazy(() => import('./pages/hospital-users/antenatal_accountadd'))
const Antenatal_triage = React.lazy(() => import('./pages/hospital-users/antenatal_triage'))
const Previous_pregnancy = React.lazy(() => import('./pages/hospital-users/previous_pregnancy'))
const Medical_notes = React.lazy(() => import('./pages/hospital-users/medical_notes'))
const Diagnose = React.lazy(() => import('./pages/diagnose/add'))
const ListPlan = React.lazy(() => import('./pages/hmoplan/list'))
const AddPlan= React.lazy(() => import('./pages/hmoplan/add'))
const RefundPage = React.lazy(() => import('./pages/prescription/refund'))
const Nhishomepage = React.lazy(() => import('./pages/nhis/homepage'))
const Auth = React.lazy(() => import('./pages/nhis/auth'))
const DispenseAddition = React.lazy(() => import('./pages/prescription/dispenseAddition'))
const RefundAddition = React.lazy(() => import('./pages/prescription/returnAddition'))
const Return_item_list = React.lazy(() => import('./pages/pharmacy_store/return_item_list'))
const LabPage = React.lazy(() => import('./pages/laboratory/labpage'))
const addCashImaging = React.lazy(() => import('./pages/imaging/inagingcash'))
const Result = React.lazy(() => import('./pages/laboratory/result'))
const viewResult = React.lazy(() => import('./pages/laboratory/viewResult'))
const viewResultImaging = React.lazy(() => import('./pages/imaging/list-list'))
/*
const TestMapnhis =React.lazy(() => import('./pages/mappings/ntest'))
const TestMapViewNhis = React.lazy(() => import('./pages/mappings/ntest-remove'))
const NhisDrugs = React.lazy(() => import('./pages/mappings/ndrugs'))
const NhisDrugsRemove = React.lazy(() => import('./pages/mappings/ndrug-remove'))
const NListInvestigationMapRem = React.lazy(() => import('./pages/mappings/ninvestigation-remove'))
const NListInvestigationMap = React.lazy(() => import('./pages/mappings/ninvestigation'))
const NServiceMap = React.lazy(() =>import('./pages/mappings/nservices'))
const NServiceMapView = React.lazy(() =>import('./pages/mappings/nservice-remove'))
*/
const MappingsView = React.lazy(() =>import('./pages/mappings/mappings'))
//====================================================
const PatientView  = React.lazy(() =>import('./pages/hospital-users/patient'));
const PatientHome = React.lazy(() =>import('./pages/hospital-users/patientHome'));
//const DependantView  = React.lazy(() =>import('./pages/hospital-users/dependant'));
//const AntenatalView = React.lazy(() =>import('./pages/hospital-users/antenatal'));
const  PatientPayment = React.lazy(() =>import('./pages/payment/patient'))
const Paynows = React.lazy(()=> import('./pages/payment/paynow'));
const payoutpatient= React.lazy(()=> import('./pages/payment/payoutpatiet'));
const PrincipalPayment = React.lazy(()=>(import('./pages/payment/principal')))
const DependantPayment = React.lazy(()=>(import('./pages/payment/dependant')))
const PayDependant= React.lazy(() => import('./pages/payment/paydependant'));
const AntenatalPayment = React.lazy(() =>import('./pages/payment/antenatal'))
const Print_Receipt = React.lazy(()=> import('./components/print-receipt'))
const Print_receiptDetails = React.lazy(()=> import('./components/print-receiptdetails'))
const  Print_refund = React.lazy(()=> import('./components/print-refund'))
const Print__outpatient_refund = React.lazy(()=> import('./components/print-outpatient-refund'))
const Print_deposit = React.lazy(()=> import('./components/print-deposit'))
const Print_outpatient = React.lazy(()=> import('./components/print-outpatient'))
const PrintPV = React.lazy(()=> import('./components/prints-pvs'))
const Print_Journal_PV = React.lazy(()=> import('./components/print-journal'))
const Print_outpatientDetails = React.lazy(()=> import('./components/print-outpatientdetails'))
const EwalletListPatient = React.lazy(()=> import('./pages/ewallet/ewallet_list_patient'))
const EwalletPatient = React.lazy(()=> import('./pages/ewallet/ewallet_patient'))
const EwalletPatientRefud = React.lazy(()=> import('./pages/ewallet/refund'))
const ListRefund = React.lazy(()=> import('./pages/refund/refundlist'))
const ViewHistory = React.lazy(()=> import('./pages/reports/viewhistory'))
const ViewHistoryDetails = React.lazy(()=> import('./pages/reports/viewhistorydetails'))
const ViewStatement = React.lazy(()=> import('./pages/reports/statement'))
const ViewStatementByUser = React.lazy(()=> import('./pages/reports/reportbyuser'))
const OutPatientView = React.lazy(()=> import('./pages/outpatient/list'))
const Show2Print = React.lazy(()=> import('./pages/reports/showtoprint'))
const OutpatientTest = React.lazy(()=> import('./pages/outpatient/test'))
const OutpatientService = React.lazy(()=> import('./pages/outpatient/service'))
const OutpatientInvestigation = React.lazy(()=> import('./pages/outpatient/investigation'))
const ListRefundOutpatient = React.lazy(()=> import('./pages/outpatient/refund'))
const OutpatientDrug = React.lazy(()=> import('./pages/outpatient/drug'))
const ViewHistoryDetailsout = React.lazy(()=> import('./pages/outpatient/viewdetails'))
const ViewStatementOutpts = React.lazy(()=> import('./pages/outpatient/statement'))
const payMiscellaneous = React.lazy(()=> import('./pages/outpatient/miscellaneous'))
const ViewDetailsTrans = React.lazy(()=> import('./pages/reports/view-details'))
const ViewStatementByDate = React.lazy(()=> import('./pages/reports/report'))
const ViewStatementByUserMode = React.lazy(()=> import('./pages/reports/per-user-mode'))
const StaffView = React.lazy(()=> import('./pages/hospital-users/staff'))
const AddStaff = React.lazy(()=> import('./pages/hospital-users/staffadd'))
const Billings = React.lazy(()=> import('./pages/billings/billings'))
const ReportByPermittedDetails = React.lazy(()=> import('./pages/reports/reportbypermitteddetails'))
const ViewStatementByDateDetails = React.lazy(()=> import('./pages/reports/previous-receips'))
const ViewInsurance = React.lazy(()=> import('./pages/nhis/insurance'))
const LoadInsurance = React.lazy(()=> import('./pages/nhis/allinsurance'))
const AdditionalItem = React.lazy(()=> import('./pages/additional_item/add'))

const ViewPost = React.lazy(()=> import('./pages/reports/viewpost'))
const ViewPosted = React.lazy(()=> import('./pages/reports/view-posted'))
const payment_Voucher = React.lazy(()=> import('./pages/payment-oucher/payment-oucher'))
const payment_Voucher_Previous = React.lazy(()=> import('./pages/payment-oucher/evoucher-prvious'))
const Gl_entry = React.lazy(()=> import('./pages/payment-oucher/journal-entry'))
const TrialBalance = React.lazy(()=> import('./pages/reports/trial-balance'))
const TrialBalanceDetails = React.lazy(()=> import('./pages/reports/trial-balance-details'))
const IncomeStatement = React.lazy(()=> import('./pages/reports/income-statement'))
const Cashbook = React.lazy(()=> import('./pages/reports/view-cashbook'))
const BalancedSheet = React.lazy(()=> import('./pages/reports/balanced-sheet'))
const PatientDetails = React.lazy(()=> import('./pages/hospital-users/patient-details'))
const ChangeProfile = React.lazy(() => import('./pages/auth/change-profile'))
const reportByUser = React.lazy(() => import('./pages/reports/user-reports-one'))
const Statement_await = React.lazy(() => import('./pages/reports/statement2'))
const Statement_Details = React.lazy(() => import('./pages/reports/statement3'))
const SlaryScale = React.lazy(() => import('./pages/payroll-setting/salary_scale'))
const Level = React.lazy(() => import('./pages/payroll-setting/level'))
const Step = React.lazy(() => import('./pages/payroll-setting/step'))
const PSSection = React.lazy(() => import('./pages/payroll-setting/pssection'))
const Psdetail = React.lazy(() => import('./pages/payroll-setting/psdetail'))
const Scalewide = React.lazy(() => import('./pages/payroll-setting/scalewide'))
const Levelwide = React.lazy(() => import('./pages/payroll-setting/levelwide'))
const Stepwide = React.lazy(() => import('./pages/payroll-setting/stepwide'))
const Employeepecific = React.lazy(() => import('./pages/payroll-setting/employee_specific')) 
const VendorList  = React.lazy(() => import('./pages/vendors/list')) 
const VendorAdd  = React.lazy(() => import('./pages/vendors/add'))
const route_of_administrationList  = React.lazy(() => import('./pages/route_of_administration/list'))
const route_of_administrationAdd  = React.lazy(() => import('./pages/route_of_administration/add'))
const consultationList = React.lazy(() => import('./pages/consultation/list'))
const consultationAdd = React.lazy(() => import('./pages/consultation/add'))
const Request = React.lazy(() => import('./pages/pharmacy_store/request'))
const Return_item = React.lazy(() => import('./pages/pharmacy_store/return_item'))

const TabsPageExample = React.lazy(() => import('./pages/patient/basic-info'))
const triage = React.lazy(()=> import('./pages/visits/triages'))
const InsurancePage = React.lazy(() => import('./pages/insurance/list'))
const InsuranceAdd = React.lazy(() => import('./pages/insurance/add'))
  const  CompanyRegistrationStepper = React.lazy(() => import('./pages/visits/add'))
  const dash = React.lazy(() => import('../src/views/widgets/accounting'))
  const ListBedWard = React.lazy(() => import('./pages/bedward/list'))
  const Addbedward = React.lazy(() => import('./pages/bedward/add'))
  const ListBed = React.lazy(() => import('./pages/bed/list'))
  const AddBed = React.lazy(() => import('./pages/bed/add'))
  const ListInventoryItem = React.lazy(() => import('./pages/inventoryitem/list'))
  const addInventoryItem = React.lazy(() => import('./pages/inventoryitem/add'))
  const Allergies = React.lazy(() => import('./pages/allergies/list'))
  const AddAllergies = React.lazy(() => import('./pages/allergies/add'))
  const Observation = React.lazy(() => import('./pages/hospital-users/observation_antenatal'))
  const Observation_list = React.lazy(() => import('./pages/hospital-users/observation-list'))
  const Prev_list = React.lazy(() => import('./pages/hospital-users/previous_pregnanct-list'))
const ListDiagnosis = React.lazy(() => import('./pages/diagnose/list'))
const DispensePage = React.lazy(() => import('./pages/prescription/dispensePage'))
const App  = React.lazy(() => import('./pages/laboratory/search'))
// Base=========================================
const Accordion = React.lazy(() => import('./views/base/accordion/Accordion'))
const Breadcrumbs = React.lazy(() => import('./views/base/breadcrumbs/Breadcrumbs'))
const Cards = React.lazy(() => import('./views/base/cards/Cards'))
const Carousels = React.lazy(() => import('./views/base/carousels/Carousels'))
const Collapses = React.lazy(() => import('./views/base/collapses/Collapses'))
const ListGroups = React.lazy(() => import('./views/base/list-groups/ListGroups'))
const Navs = React.lazy(() => import('./views/base/navs/Navs'))
const Paginations = React.lazy(() => import('./views/base/paginations/Paginations'))
const Placeholders = React.lazy(() => import('./views/base/placeholders/Placeholders'))
const Popovers = React.lazy(() => import('./views/base/popovers/Popovers'))
const Progress = React.lazy(() => import('./views/base/progress/Progress'))
const Spinners = React.lazy(() => import('./views/base/spinners/Spinners'))
const Tables = React.lazy(() => import('./views/base/tables/Tables'))
const Tooltips = React.lazy(() => import('./views/base/tooltips/Tooltips'))

// Buttons /change-profile
const Buttons = React.lazy(() => import('./views/buttons/buttons/Buttons'))
const ButtonGroups = React.lazy(() => import('./views/buttons/button-groups/ButtonGroups'))
const Dropdowns = React.lazy(() => import('./views/buttons/dropdowns/Dropdowns'))

//Forms
const ChecksRadios = React.lazy(() => import('./views/forms/checks-radios/ChecksRadios'))
const FloatingLabels = React.lazy(() => import('./views/forms/floating-labels/FloatingLabels'))
const FormControl = React.lazy(() => import('./views/forms/form-control/FormControl'))
const InputGroup = React.lazy(() => import('./views/forms/input-group/InputGroup'))
const Layout = React.lazy(() => import('./views/forms/layout/Layout'))
const Range = React.lazy(() => import('./views/forms/range/Range'))
const Select = React.lazy(() => import('./views/forms/select/Select'))
const Validation = React.lazy(() => import('./views/forms/validation/Validation'))

const Charts = React.lazy(() => import('./views/charts/Charts'))

// Icons
const CoreUIIcons = React.lazy(() => import('./views/icons/coreui-icons/CoreUIIcons'))
const Flags = React.lazy(() => import('./views/icons/flags/Flags'))
const Brands = React.lazy(() => import('./views/icons/brands/Brands'))

// Notifications
const Alerts = React.lazy(() => import('./views/notifications/alerts/Alerts'))
const Badges = React.lazy(() => import('./views/notifications/badges/Badges'))
const Modals = React.lazy(() => import('./views/notifications/modals/Modals'))
const Toasts = React.lazy(() => import('./views/notifications/toasts/Toasts'))

const Widgets = React.lazy(() => import('./views/widgets/Widgets'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/theme', name: 'Theme', element: Colors, exact: true },
  { path: '/theme/colors', name: 'Colors', element: Colors },
  { path: '/theme/typography', name: 'Typography', element: Typography },

  //=====================Scanner===========
  {path:'/pages/auth/scanner/', name: 'Code Reader', element: Scanner },
    //=================================
  {path: '/hospitals', name:'Hospital', element: Phc},
  {path: '/hospital/add', name:'Hospital', element: AddHospital},
  {path: '/:id/hospital', name:'Hospital', element: EditHospital},
  {path: '/:id/hospital/view', name:'Hospital', element: ViewHospital },
//================================
 {path: '/users/list', name:'Users', element: ListUsers },
 {  path: "/user/activate/0/1", name:'Password',  element: ActivateUser},
 {  path: "/user/Deactivate/0/1/0", name:'Password',  element: DeactivateUser},
 {  path: "/user/change-role/0/1/0/1", name:'Change Role',  element: ChangeRoleUser},
 {  path: "/auth/getcodes/", name:'Codes',  element: getCodes},
 //---------------------------------------
 {  path: "/insurance/list", name:'View Insurance',  element: ViewInsurance},
 {  path: "/insurance/list/2", name:'Insurance',  element: LoadInsurance},
 
//================================
{path: '/print/form/:id', name : 'PrintForm', element: PrintForm },
{path: '/print/PV/1/0', name : 'E-VOURCHER', element: PrintPV } ,

{path: '/receipt', name : 'Receipt', element: Receipt },
{path: '/renewal/rrr/', name : 'Renewal', element: Renewal },
{path: '/new/auth/', name : 'New_Tariff', element: NewRegWithTransfer },

{path: '/new/auth/add', name : 'Bulk_Add', element: BulkAdd },

{path: '/user-rrr/', name: 'User_RRR', element: ListRRR},
{path: '/user-rrr/view-list/', name: 'RRR', element: ListRRRByUser},
{path: '/user-rrr/dependants', name: 'List_dependants', element: ListDependants},
{path: '/user-rrr/generate/payment', name: 'Generate_Payment', element: GeneratePayment},
{path: '/user-rrr/add', name: 'User_RRR', element:AddUserRRR },
{path: '/delete', name:'Delete', element: Delete},
{path: '/chart-dialog', name:'Chart', element: ChartDialog},
{path: '/change-passport', name: 'Change_password', element: ChangePassword },
{ path: '/passport-change/auth/file/1', element: ChangePort},
{path: '/role/list', name:'List_roles', element:List},
{path: '/role/add', name:'Add_roles', element: Add},
{path: '/:id/role/0', name:'AssignPermissions', element: AssignPermissions},
{path: '/:id/role/view', name: 'ViewPermissions', element: ViewAssignPermissions},
{path: '/:id/role', name:'Edit', element: Edit},
  {
  path: "/country",
  name:'ListCountry',
  element: ListCountry
}
,
  {
  path: "/:id/country",
  name:'EditCountry',
  element: EditCountry
}
,
{
  path: "/country/add",
  name:'AddCountry',
  element: AddCountry
}
,
  {
  path: "/hmo",
  name:'HMO',
  element: ListHmo
}
,
  {
  path: "/:id/hmo",
  name:'EditHmo',
  element: EditHmo
}
,
{
  path: "/hmo/add",
  name:'AddHMO',
  element: AddHmo
},
 {
  path: "/region",
  name:'List_Region',
  element: ListRegion 
},
 {
  path: "/:id/region",
  name:'EditRegion',
  element: EditRegion
}
,
{
  path: "/region/add",
  name:'AddRegion',
  element: AddRegion
}
,
 {
  path: "/state",
  name:'ListStates',
  element: ListStates
},

 {
  path: "/state/add",
  name:'State',
  element: AddStates
},
 {
  path: "/0/state",
  name:'State',
  element: EditStates
},

 {
  path: "/lga",
  name:'LGA',
  element: ListLga 
},

 {
  path: "/lga/add",
  name:'LGA',
  element: AddLga
},
 {
  path: "/0/lga",
  name:'LGA',
  element: EditLga
},
{
  path: "/ward",
  name:'Ward',
  element: ListWard
},

 {
  path: "/ward/add",
  name:'Ward',
  element: AddWard
},
 {
  path: "/0/ward",
   name:'Ward',
  element: EditWard
},
 {
  path: "/form/register",
   name:'Registration',
  element: ListRegister
},

 {
  path: "/form/register/add",
  name:'Registration',
  element: AddRegister
},
{
  path: "/:id/register/3",
  name:'Registration',
  element: ViewForm
},
{
  path: "/:id/register",
  name:'Registration',
  element: EditRegister
},
  {
  path: "/change-password",
  name:'Password',
  element: ChangePassword
},
 
  {
  path: "/gifship-list",
  name:'Sub',
  element: GifshipList
}
,
  {
  path: "/gifshipt",
    name:'sub',
  element: GifshipType
},
 {
  path: "/gifshipedit/:id",
    name:'Sub',
  element: GifshipEdit
},
{
  path: "/gifshipPackage",
    name:'Sub',
  element: GifshipPackageList
}
,
{
  path: "/gifshipPackage/add",
    name:'Sub',
  element: AddGifshipPackage
},
{
  path: "/gifshipPackage/:id/edit",
    name:'Sub',
  element: EditGifshipPackage
},
//==============account===========
{
path:"/account/type/",
name: "Account Type",
element: list_account_type
},
{
path: "/account/type/add",
name: "Add",
element: add_account_type
},
{
  path: "/chart/of/account/",
  name: "Chart of Account",
  element: CustomizedTreeView
},
{
  path: "/bank/",
  name: "Bank",
  element: Banklist
},
{
  path: "/bank/add",
  name: "ADD",
  element: Bank

},
{
path:'/account/',
name: 'Account',
element: AccountList
},
{
  path:'/drug/mappings/',
  name: 'Drugs Mappings',
  element: Accountmap
  },
  {
path: '/drug/mappings/view/',
name: 'View Mapped Drugs',
element: ListDrugRemove
  },
  
{
  path:'/investigation/mappings/',
  name: 'Investigation',
  element: InvestigationMap
  },
  
      {
        path:'/investigation/mappings/view',
        name: 'Mapped Investigation',
        element: InvestigationMapView
        },
  {
    path:'/service/mappings/',
    name: 'Service Mappings',
    element: ServiceMap
    },
    {
      path:'/service/mappings/view',
      name: 'Service Mapped',
      element: ServiceMapView
      },
  
    {
      path:'/test/mappings/',
      name: 'Test Mappings',
      element: TestMap
      },
      {
        path:'/test/mappings/view',
        name: 'Test Mapped',
        element: TestMapView
        },
        {
path: '/test/add',
name: 'Test',
element: TestAdd
        },
      
        ///
        {
          path:'/mappings/view/all',
          name: 'View Mapped',
          element: MappingsView
        },
        {
          path:'/patient/',
          name: 'Patients',
          element: PatientView
          },
          {
            path:'/patient/1',
            name: 'Patient Page',
            element: PatientPayment
          },
          {
            path: '/paynow/0',
            name: 'Payment',
            element: Paynows
          },
          {
            name: 'NHIS Principal',
            path: '/principal/payment/1',
            element: PrincipalPayment
          },
          {
            name: 'NHIS Dependants',
            path: '/dependant/payment/1',
            element: DependantPayment
          },
          {
            path: '/paynow/0/dependant',
            name: 'Payment Dependant',
            element: PayDependant
          },
          {
            path: '/antenatal/payment/1',
            name: 'Ante Natal',
            element: AntenatalPayment
          },
{
path: '/print-receipt/1',
name: 'Print Receipt',
element: Print_Receipt
},
{
  path: '/print-out-patient-refund/1/2',
name: 'Print Receipt',
element: Print__outpatient_refund
},
{
  path: '/print-receipt/1/details',
  name: 'Print Details',
  element: Print_receiptDetails
  },
  {
    path: '/print-receipt/deposit/details/',
    name: 'Print Deposit',
    element: Print_deposit
    },
    {
      path: '/print-receipt/refund/',
      name: 'Print Refund',
      element: Print_refund
      },
    
  
{
  path: '/ewallet/1',
  name: 'List Deposits',
  element: EwalletListPatient
  },
  {
    path: '/ewallet/add',
    name: 'Add Deposits',
    element: EwalletPatient
    },
    {
      path: '/ewallet/refund',
      name: 'Refund Deposit',
      element: EwalletPatientRefud
      },
      {
        path: '/payment/refund/transaction',
        name: 'Refund',
        element: ListRefund
        },
        {
          path: '/payment/transaction/history',
          name: 'Transaction History',
          element: ViewHistory
          },
          {
            path: '/payment/transaction/history/details',
            name: 'Transaction History',
            element: ViewHistoryDetails
            }, 
            {
              path: '/statemet/1',
              name: 'Transaction Statemet',
              element: ViewStatement
              },
              {
                path: '/out-patient/',
                name: 'Out-patient',
                element: OutPatientView
                }, 
                {
                  path: '/out-patient/test',
                  name: 'Test',
                  element: OutpatientTest
                  },
                  {
                    path: '/out-patient/service',
                  name: 'Service',
                    element:OutpatientService
                  },
                  {
                  path: '/payoutpatient/0/out-patient',
                  name: 'Pay Out-patient',
                  element: payoutpatient
                  },
                  {
                    path: '/out-patient/investigation',
                  name: 'Investigation',
                    element: OutpatientInvestigation
                  },
                  {
                    path: '/out-patient/drug',
                  name: 'Drugs',
                    element: OutpatientDrug
                  },
                  {
                    path: '/out-patient/view/details',
                  name: 'Details Transaction',
                    element: ViewHistoryDetailsout
                  },
                  {
path: '/out-patient/print/0',
name: 'Print Transaction',
element:Print_outpatient
                  },
                  {
                    path: '/out-patient/print/0/details',
name: 'Print Transaction',
element: Print_outpatientDetails
                  },
                  {
                    path: '/out-patient/report/statement',
                    name: 'Statement of Transaction',
                    element: ViewStatementOutpts
                  },
                  {
                    path: '/out-patient/miscellaneous/payment/0',
                    namne: 'Miscellaneous Transaction',
                    element: payMiscellaneous
                  },
                  {
                    path: '/out-patient/refund/1',
                    namne: 'Refund',
                    element: ListRefundOutpatient
                  },
                  {
                    path: '/per-user/',
                    name: 'Statement of Transaction',
                    element: ViewStatementByUser
                  },
                  {
path:'/view-details/req/1',
name: 'Details of Transaction',
element: ViewDetailsTrans
},
{
  path:'/per-user-all/',
  name: 'Transaction Report',
element: ViewStatementByDate
},
{
  path:'/per-user-mop/',
  name: 'Transaction Report',
element: ViewStatementByUserMode
},
{
  path:'/staff/',
  name: 'Staff',
  element: StaffView
},
{
path: '/staff/add',
name: 'Staff',
element: AddStaff
},
{
  path:'/billings/1',
  name: 'Billings',
  element: Billings

},
{path: '/report-by-user/permitted/',
name: 'View Permitted Details',
  element: ReportByPermittedDetails
},
{
  path: '/previous/trans/reports/',
  name: 'Previous Receipts',
  element: ViewStatementByDateDetails
},
 {
   path: '/Show2Print',
  name: 'Previous Receipts',
element: Show2Print
 },  
 {
path: '/view2Post/1/2',
name: 'View Transactions',
element: ViewPost
 },
 {
path:'/coy-information/',
name: 'Company Information',
element: CoyInfo
 },
 {
path: '/payment-oucher',
name: 'eVourcher',
element: payment_Voucher
 },
 {
  path: '/evoucher-previous-trans/',
  name: 'Previous Payment Voucher',
  element: payment_Voucher_Previous

 },
 {
path: '/gl-entry/add',
name: 'GL ENTRY',
element: Gl_entry
 },
 {
path: '/print/PV/1/j/1',
name: 'Journal',
element: Print_Journal_PV
 },
 {
  path: '/journal/view/',
  name: 'View Posted Journal',
  element: ViewPosted
 },
{
path: '/trial-balance/1',
name: 'Trial Balance Report',
element: TrialBalance
},
   {
    path: '/trial-balance/1/2/',
    name: 'Trial Balance Detail Report',
    element: TrialBalanceDetails
   },             
    {
path: '/per-user-statement-position/',
name: 'Income Statement',
element: IncomeStatement
    },
    {
path: '/per-user-statement-cashbook/',
name: 'Cashbook Report',
element: Cashbook
    },
    {
path: '/per-user-statement-balance-sheet/',
name: 'Balance Sheet',
element: BalancedSheet
    },
    {
path: '/patient/details/:id',
name: 'Patient Detail Information',
element: PatientDetails
    },
    {
path: '/patient/details/antenatal/add',
name: 'Ante-natal',
element: antenatal_account
    },
    {
path: '/patient/details/antenatal/add/1',
namne:'Ante-natal',
element: antenatal_accountAdd
    },
    {
path: '/patient/details/ante/natal/add/1',
name: 'Ante Natal Triage',
element: Antenatal_triage
    },
    {
path: '/change-profile',
name: 'Change Profile',
element: ChangeProfile
    },
    {
      path: '/view/1/2',
      name: 'Report',
      element: reportByUser
          },
   {
    path: '/statemet/await/2',
      name: 'Statement Await',
      element: Statement_await
    
   },
   {
    path: '/statemet/details/2',
      name: 'Statement',
      element: Statement_Details
    
   },
   {
path: '/patients/go/1',
name: 'Basic Info',
element: TabsPageExample
   },
   {
path: '/salary/scale/',
name: 'Salary Scale',
element: SlaryScale
   }, 
   {
    path: '/level/scale/',
    name: 'Salary - Levels',
    element: Level
       },
       {
        path: '/step/scale/',
        name: 'Salary - Step',
        element: Step
           },
           {
path: '/ps/section/',
name: 'PS Section',
element: PSSection
           },
           {
            path: '/ps/section/detail',
            name: 'PS Details',
            element:  Psdetail
                       },
                       {
                        path: '/scale/detail',
                        name: 'Scalewide',
                        element:  Scalewide
                                   },
                                   {
                                    path: '/scale/detail/level',
                                    name: 'Levelwide',
                                    element:  Levelwide
                                               },
                                               {
                                                path: '/scale/detail/step',
                                                name: 'Stepwide',
                                                element:  Stepwide
                                                           },
                                                           {
                                                            path: '/scale/detail/employee',
                                                            name: 'Employee',
                                                            element:  Employeepecific
                                                                       },
   

                                                                       {
path:'/insurance',
name: 'Insurance',
element: InsurancePage
                                                                       },
{
  path:'/insurance/add',
name: 'Insurance',
element: InsuranceAdd
},
{
path: '/allerges/',
name: 'Allergies',
element: Allergies
},
{
  path: '/allergies/add/:id',
  name: 'Allergies/',
  element: AddAllergies
},
{
path: '/visits/:id',
name: 'Visits',
element: CompanyRegistrationStepper
},
{
path: '/observation/list/list/1',
name: 'Observation',
element: Observation_list
},
{
  path: '/obser/observation/:id',
name: 'Observation',
element:Observation
},
{
path: '/triages/:id',
name: 'Triage',
element:triage
},
{
path: '/triage/view/patient/1',
name: 'Triage',
element: viewtriage
},
{
path: '/triage/view/1/:id',
name: 'Triage',
element: viewOne
},
{
path: '/complaint/',
name: 'Complaint List /',
element: Listcomplaint
},
{
  path: '/complaint/add',
  name: 'Complaint',
  element: Addcomplaint
  },
  {
path: '/physical/add/:id',
name: 'Physical/Examination',
element: AddPhysical_exam
  },
  {
    path: '/physical/',
    name: 'Physical Examination',
    element: Physical_exam
      },
  
{
  path: '/dashboard/1/',
  element:dash
  },
  {
    path: '/service/add/',
    name: 'Service',
    element: ServiceAdd

  },
  {
path:'/investigation/add/',
name:'Investigation',
element: InvestigationAdd
  },
  {
path: '/drug/add/',
name: 'Add Drug',
element: DrugAdd
  },
  {
path: '/inventory/add/',
name: 'Inventory',
element: addInventories
  },
  {
    path: '/inventory/',
    name: 'Inventory',
    element: ListInventories
  },
  {
path: '/measurement/',
name: 'Measurement',
element:ListMeasurement
  },
  {
path: '/measurement/add/',
name: 'Measurement',
element: AddMeasurement
  },
  {
path: '/dosage/',
name: 'Dosage',
element: ListDosage
  },
  {
path: '/dosage/add',
name:'Dosage',
element: AddDosage
  },
  {
path:'/bedward/',
name:'Ward',
element: ListBedWard
  },
  {
path: '/bedward/add',
name: 'Add Ward',
element: Addbedward
  },
  {
    path: '/bed/add',
    name: 'Add Bed',
    element:AddBed
    },
    {
        path: '/bed/',
        name: 'List Ward',
        element: ListBed
    },
    {
path:'/invitem/',
name: 'Inventory/Store Item',
element: ListInventoryItem
    },
    {
path: '/invitem/add/1',
name: 'Inventory/Store Item',
element: addInventoryItem
    },
    {
path: '/previous/pregnancy/:id',
name: 'Previous Pregnancy',
element: Previous_pregnancy
    },
    {
path: '/previous-pregnancy/list/',
name: 'Previous Pregnancy',
element: Prev_list
    },
    {
path: '/vendor/',
name: 'Ventors',
element: VendorList
  },
  {
path: '/vendor/add/',
name: 'Vendors',
element: VendorAdd
    },
    {
           path: '/route/admin/',
           name: 'Route of Administartion',
           element:route_of_administrationList
    },
    {
            path: '/route/admin/add',
            name: 'Route of Administartion',
            element:route_of_administrationAdd
    },
    {
     path: '/PharmacyPage/',
     name: 'Pharmacy Page',
     element: PharmacyPage
    },
      {
       path: '/pharmacy/',
       name: 'Pharmacy Store',
       element: pharmacy_store_List
      },
      {
            path: '/pharmacy/add/:id/:name',
            name: 'Pharmacy Store',
            element: pharmacy_store_Add
   },
  {
path: '/medical-note/add',
name: 'Medical_notes',
element:Medical_notes
               },{
path:'/diagnose/',
name:'Diagnosis',
element: Diagnose
               },
               {
path: '/diagnose/list/',
name: 'Diagnosis',
element: ListDiagnosis
               },
               {
path:'/prescription/add/1',
name: 'Prescription',
element: Prescription
  },
  {
    path:'/prescription/',
    name: 'Prescription',
  element: ListPrescription
},
{
path: '/hmoplan/add',
name: 'Plan',
element: AddPlan

},
{
path: '/hmoplan/',
name: 'Plan',
element: ListPlan
},
{
path: '/consultation/',
name: 'Consultation',
element: consultationList
},
{
  path: '/consultation/add',
  name: 'Consultation',
  element: consultationAdd
  },
  {
path:'/additional/item/add/:id',
name: 'Additional Item',
element: AdditionalItem
  },
  {
path: '/dispense/',
name: 'Dispense',
element: DispensePage
},
{
path: '/dispense/refund/',
name: 'Refund transaction',
element: RefundPage
},
{
  path: '/nhis/homepage/',
  name: 'NHIS',
  element: Nhishomepage
},
{
path: '/auth/code/:id',
name: 'Auth',
element: Auth
},
{
path: '/dispense/addional/item',
name: 'Dispense Additional Item',
element: DispenseAddition
},{
path: '/dispense/addition/item/return',
name: 'Return Item',
element: RefundAddition
},
{
  path: '/request/',
  name: 'Request',
  element: Request
},
{
path: '/return/',
name: 'Return Item',
element: Return_item
},
{
path: '/return/list/0',
name: 'Return Item List',
element: Return_item_list
},
{
path: '/lab/',
name: 'Laboratory Page',
element: LabPage
},
{
  path: '/lab/test/:id',
  name: 'Test',
  element: addTest
},
{
path:'/lab/test/diagnosis/:id',
name:'Diagnosis',
element: Diagnosis_test
},
  {
 path: '/result/',
 name: 'Test Result',
 element: Result
  },{
 path: '/view/result/',
 name: 'View Test Result',
 element: viewResult
  },
  {
 path: '/doctor/',
 name:'Doctor Dialog',
 element: doctorHome
  }, 
  {
path: '/consulting/:id',
name: 'Doctor Page',
element: Consulting
  },
  {
path: '/imagingpage/',
name: 'Imaging',
element: ImagingPage
  },
  {
   path: '/imaging/add/:id',
   name: 'Investigation',
   element: addImage
  },{
    path:'/write/result/',
    name: 'investigation',
    element: ResultImaging
  }
  ,{
    path: '/service/con/add',
    name: 'services',
    element: ServicesPage
  },{
    path: '/service/view/add',
    name: 'Service',
    element: ServiceAdds
  },
  {
    path: '/nursing/',
    name: 'Nursing',
element: NursingPage
  },
  {
  path:'/nursing/view/:id',
  name:'Nursing',
  element: NursingHome
  },
  {
path: '/admission/:id',
name: 'Admission',
element: Admission
  }, 
  {
    path:'/discharged/:id',
    name: 'Discharge',
    element: Discharde
  },
  {
    path: '/nursing-notes/:id',
    name: 'Nursing Notes',
    element: notes
  },{
path: '/observation/:id',
name: 'Observation',
element: ObservationList
  },
  {
    path: '/viewresultimaging/',
    name: 'View Imaging',
    element: viewResultImaging
  },
  {
path: '/care/plan/',
name: 'Care Plans',
element: Care_plan
  },
  {
    path: '/surgery/',
    name: 'Surgery',
    element: Surgery
  },{
  path: '/surgery/post/',
  name: 'Post-Operation Procedutes',
  element: Postoperation
  },
  {
path: '/immunization/:id',
name: 'Immunization',
element: immunization
  },
  {
path:'/at-birth/all',
name: 'Immunization',
element: AtBirth
  },
  {
    path: '/at6weeks/',
    name:' Immunization at 6weeks',
    element: At6weeks
  },{
    path: '/at10weeks/',
    name: 'Immunization at 10weeks',
    element:At10weeks
  }
  ,{
    path: '/at14weeks/',
    name: 'Immunization at 10weeks',
    element:At14weeks
  }
  ,{
     path: '/at6months/',
    name: 'Immunization at 6months',
    element:At6months
  }
  ,{
     path: '/at9months/',
    name: 'Immunization at 9months',
    element:At9months
  }
  ,{
     path: '/at1year/',
    name: 'Immunization at 1 Year',
    element:At1year
  }
  ,{
     path: '/at15months/',
    name: 'Immunization at 15 months',
    element:At15months
  }
  ,{
     path: '/at2years/',
    name: 'Immunization at 2 years',
    element:At2years
  },{
    path:'/close/',
    name:'Completed/Discontinued',
    element: close
  },{
    path: '/PatientHome/',
    name: 'Patient ',
    element: PatientHome
  },{
    path: '/delivery/',
    name: 'Delivery',
    element: deliveryAdd
  }
  ,{
    path: '/delivery/list/',
    name: 'Delivery',
    element: ListDelivery
  },
  {
 path: '/GOPDPage/',
 name: 'GOPD',
 element: GOPDPage
  },
  {
    path: '/additionaltreatment/',
    name: 'Additional Treatment',
    element: AdditionalTreatment
  },
  {
 path: '/medpage/',
 name: 'Medical Records',
 element: MedPage
  },
  {
    path:'/alert/',
    name: 'Alert',
    element: Alert
  },{
    path: '/alert/update',
    name: 'Alert Update',
    element: AlertUpdate
  },{
   path: '/viewrequest/',
   name:'Request',
   element: ViewRequest
  },{
    path:'/RequestResponse/',
    name: 'Request Response',
    element: RequestResponse
  },
  {
  path:'/basic-edit/info/',
  name: 'Edit Profile',
  element: BasicEdit
  },{
path: '/SurgeryPage/',
name: 'Theather',
element: SurgeryPage
  },{
path: '/ImmunePage/',
name: 'Immunization',
element: ImmunePage
  },
  {
    path: '/DrugHistory/',
    name: 'Drug History',
    element: DrugHistory
  },{
    path: '/AntenalVisits/',
    name: 'Visits',
    element: AntenalVisits
  },{
    path: '/NhisPage/',
    name: 'NHIS',
    element: NhisPage
  },{
    path: '/NhisDialog/',
    name: 'NHIS',
    element: NhisDialog
  },
  {
path: '/nursing/load/:id',
name: 'Loading',
element: load
  },{
 path:'/loader/',
 name: 'Bulk Upload of HMO',
 element: CsvUploader
  },{
 path: '/basic-info-edit/',
 name: 'Edit Insurance',
 element: EditInsurance
  },
  {
 path: '/investigation/history',
 name: 'Radiology History',
 element: HistoryInvestigation
  },
  {
  path: '/test/history/',
  name: 'Test History',
  element: HistoryTest
  },
{
path: '/addCashImaging/',
name: 'Cash Investigation',
element: addCashImaging
},
{
path: '/addTestcash/',
name: 'Cash Test',
element: addTestcash
},
{
path:'/OpdTabs/',
name: 'OPD Information',
element: OpdTabs
},{
path: '/Consumablespharmacy_store_Add/:id/:name',
name: 'Pharmacy Consumables',
element: Consumablespharmacy_store_Add
},
{
path: '/CsvUploaderDiagnosis/',
name: 'Upload Diagnosis',
element: CsvUploaderDiagnosis
},
{
path: '/Complete/',
name:'Complete Successful',
element: Complete
},
{
path: '/VisitComplete/',
name : 'Visit Complete',
element: VisitComplete
},
//==============================================
/*
  { path: '/base', name: 'Base', element: Cards, exact: true },
  { path: '/base/accordion', name: 'Accordion', element: Accordion },
  { path: '/base/breadcrumbs', name: 'Breadcrumbs', element: Breadcrumbs },
  { path: '/base/cards', name: 'Cards', element: Cards },
  { path: '/base/carousels', name: 'Carousel', element: Carousels },
  { path: '/base/collapses', name: 'Collapse', element: Collapses },
  { path: '/base/list-groups', name: 'List Groups', element: ListGroups },
  { path: '/base/navs', name: 'Navs', element: Navs },
  { path: '/base/paginations', name: 'Paginations', element: Paginations },
  { path: '/base/placeholders', name: 'Placeholders', element: Placeholders },
  { path: '/base/popovers', name: 'Popovers', element: Popovers },
  { path: '/base/progress', name: 'Progress', element: Progress },
  { path: '/base/spinners', name: 'Spinners', element: Spinners },
  { path: '/base/tables', name: 'Tables', element: Tables },
  { path: '/base/tooltips', name: 'Tooltips', element: Tooltips },
  { path: '/buttons', name: 'Buttons', element: Buttons, exact: true },
  { path: '/buttons/buttons', name: 'Buttons', element: Buttons },
  { path: '/buttons/dropdowns', name: 'Dropdowns', element: Dropdowns },
  { path: '/buttons/button-groups', name: 'Button Groups', element: ButtonGroups },
  { path: '/charts', name: 'Charts', element: Charts },
  { path: '/forms', name: 'Forms', element: FormControl, exact: true },
  { path: '/forms/form-control', name: 'Form Control', element: FormControl },
  { path: '/forms/select', name: 'Select', element: Select },
  { path: '/forms/checks-radios', name: 'Checks & Radios', element: ChecksRadios },
  { path: '/forms/range', name: 'Range', element: Range },
  { path: '/forms/input-group', name: 'Input Group', element: InputGroup },
  { path: '/forms/floating-labels', name: 'Floating Labels', element: FloatingLabels },
  { path: '/forms/layout', name: 'Layout', element: Layout },
  { path: '/forms/validation', name: 'Validation', element: Validation },
  { path: '/icons', exact: true, name: 'Icons', element: CoreUIIcons },
  { path: '/icons/coreui-icons', name: 'CoreUI Icons', element: CoreUIIcons },
  { path: '/icons/flags', name: 'Flags', element: Flags },
  { path: '/icons/brands', name: 'Brands', element: Brands },
  { path: '/notifications', name: 'Notifications', element: Alerts, exact: true },
  { path: '/notifications/alerts', name: 'Alerts', element: Alerts },
  { path: '/notifications/badges', name: 'Badges', element: Badges },
  { path: '/notifications/modals', name: 'Modals', element: Modals },
  { path: '/notifications/toasts', name: 'Toasts', element: Toasts },
  { path: '/widgets', name: 'Widgets', element: Widgets },
*/  
   
]

export default routes
