import * as React from 'react';
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Box from '@mui/material/Box';
import { useSpring, animated } from '@react-spring/web';
import SvgIcon from '@mui/material/SvgIcon';
import app from '../../helpers/axiosConfig'
import Collapse from '@mui/material/Collapse';
import { alpha, styled } from '@mui/material/styles';
import { TreeView } from '@mui/x-tree-view/TreeView';
import { TreeItem, treeItemClasses } from '@mui/x-tree-view/TreeItem';
import ChartDialog from '../../components/chartofaccountDialog';
import { object } from 'prop-types';
import { formatCurreny } from '../../components/formatCurrency';
import formatDate from '../../components/formatDate';

import { CButton, CFormInput, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import Print from '@mui/icons-material/Print';
import { AuthContext } from '../../context/authContext';
import showToastMessage from '../../components/toast';

function MinusSquare(props) {

  return (
    <SvgIcon fontSize="inherit" style={{ width: 14, height: 14 }} {...props}>
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 11.023h-11.826q-.375 0-.669.281t-.294.682v0q0 .401.294 .682t.669.281h11.826q.375 0 .669-.281t.294-.682v0q0-.401-.294-.682t-.669-.281z" />
    </SvgIcon>
  );
}

function PlusSquare(props) {
  return (
    <SvgIcon fontSize="inherit" style={{ width: 14, height: 14 }} {...props}>
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 12.977h-4.923v4.896q0 .401-.281.682t-.682.281v0q-.375 0-.669-.281t-.294-.682v-4.896h-4.923q-.401 0-.682-.294t-.281-.669v0q0-.401.281-.682t.682-.281h4.923v-4.896q0-.401.294-.682t.669-.281v0q.401 0 .682.281t.281.682v4.896h4.923q.401 0 .682.281t.281.682v0q0 .375-.281.669t-.682.294z" />
    </SvgIcon>
  );
}

function CloseSquare(props) {
  return (
    <SvgIcon
      className="close"
      fontSize="inherit"
      style={{ width: 14, height: 14 }}
      {...props}
    >
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M17.485 17.512q-.281.281-.682.281t-.696-.268l-4.12-4.147-4.12 4.147q-.294.268-.696.268t-.682-.281-.281-.682.294-.669l4.12-4.147-4.12-4.147q-.294-.268-.294-.669t.281-.682.682-.281.696 .268l4.12 4.147 4.12-4.147q.294-.268.696-.268t.682.281 .281.669-.294.682l-4.12 4.147 4.12 4.147q.294.268 .294.669t-.281.682zM22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0z" />
    </SvgIcon>
  );
}

function TransitionComponent(props) {
  const style = useSpring({
    to: {
      opacity: props.in ? 1 : 0,
      transform: `translate3d(${props.in ? 0 : 20}px,0,0)`,
    },
  });

  return (
    <animated.div style={style}>
      <Collapse {...props} />
    </animated.div>
  );
}
//onClick={() => handleChange(props.nodeId)}
const CustomTreeItem = React.forwardRef((props, ref) => (
  <TreeItem {...props} TransitionComponent={TransitionComponent} ref={ref}  />
));

const StyledTreeItem = styled(CustomTreeItem)(({ theme }) => ({
  [`& .${treeItemClasses.iconContainer}`]: {
    '& .close': {
      opacity: 0.3,
    },
  },
  [`& .${treeItemClasses.group}`]: {
    marginLeft: 15,
    paddingLeft: 18,
    borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`,
  },
}));

export default function BalancedSheet() {
  //const navigate = useNavigate();
 const [data, setData] = useState([])
 const [arr, setArr] = useState([])
 const [arrHead, setArrHead] = useState([])
 const [resultId, setResultId] = useState([])
 const {currentUser, permissions } = useContext(AuthContext);
 const [count, setCount] = useState(0)
 const [prdObj, setPrdObj] = useState([])
 const [grpHeader, setGrpHeader] = useState([])
 const [inputs, setInputs] = useState({
  sdate: formatDate(new Date()), edate: formatDate(new Date())
 })
var TCREDIT = 0
var TDEBIT = 0
var ECREDIT = 0
var EDEBIT = 0
var EQCREDIT = 0
var EQDEBIT = 0
const  asset = [1, 3, 5, 9]
const liabilities = [4, 6, 2]
const equity = [8]

  useEffect(()=>{
    const loadItem = async e =>{
      await app.get(`/journal/get/all/0/d/1/2/3/xyz/1/`)
      .then(res =>{
       setArr(res.data.l)
       setArrHead(res.data.h)
 const arrays = res.data.l;
 let tree = [], arrayDictionary = {};
    
    // First map the nodes of the array to an object/dictionary where the key is their id
    arrays.forEach((cat) => {
      arrayDictionary[cat.id] = cat;
      arrayDictionary[cat.id]["children"] = [];
    });
    
    
    // for each entry in the dictionary
    for (var entry in arrayDictionary) {

      // get all the data for this entry in the dictionary
      const mappedElem = arrayDictionary[entry];

      // if the element has a parent, add it
      if (
        mappedElem.parendId && // the dictionary has a parent
        arrayDictionary[mappedElem["parendId"]] // and that parent exists
        ) {

        arrayDictionary[mappedElem["parendId"]]["children"].push(mappedElem);
      }
      // else is at the root level (parentid = null or 0)
      else {
        tree.push(mappedElem);
      }
    }
    setData (tree);
        
      })
      .catch(err=>{
      })
  }
   loadItem()
   
  }, [count])

//=================================
let getDescendants = (id, source) => {
  let result = [];
  for (let node of source) {
      if (node.id === id || node.parend_id === id ) {
          result.push(node);
      }
  }
  return result;
}
function calculateValues(o) {
  o.totalCredit = (o.children || []).reduce(function (r, a) {
      calculateValues(a);				
      return r + (a.credit || 0) + (a.totalCredit || 0);
  }, 0);
}

function objectflattener(object){
  return Reflect.apply(Array.prototype.concat, [], Object.keys(object).map(key=>{
    if(object[key] instanceof Object){
      return objectflattener(object[key])
    }
    return `${key}:${object[key]}`
  }))
}


var newArray = getDescendants(1, arr)
  var object = Object.assign({}, ...newArray);
 //console.log(object);
 

 //load the treeview
 const getTreeItemsFromData = (treeItems) => {
  return treeItems.map((treeItemData) => {
      let children = undefined;
      if (treeItemData.children && treeItemData.children.length > 0) {
        children = getTreeItemsFromData(treeItemData.children);
      }
      return <StyledTreeItem  key={treeItemData.id} nodeId={treeItemData.id} 
      label={<CTableRow><CTableDataCell>{treeItemData.name}</CTableDataCell><CTableDataCell></CTableDataCell><CTableDataCell></CTableDataCell></CTableRow>
      } 
      children={children} />;
 
      });
};


const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}
  const print =()=>{
    try {const printContents = document.getElementById('printableDiv').innerHTML
     const originalContents = document.body.innerHTML;
     document.body.innerHTML = printContents;
     window.print();
     document.body.innerHTML = originalContents}
     catch(err){
       return null
     }
   }

   const displayResult = async e =>{
    try{
      while(prdObj.length > 0){
        prdObj.pop()
      }
      const idArray = [1, 3, 5, 9, 4, 6, 2, 8];
    for(var item = 0; item < arrHead.length; item++){
     // if(arrHead[item].id === 7 || arrHead[item].id === 10){
        if(idArray.includes(arrHead[item].id)) {
      await app.get(`/journal/get/all/0/d/1/2/3/xyz/1/${arrHead[item].id}/`).then(res=>{
      (res.data).map(async(k)=>{
        var dataObj = {}
        var credit = 0
        var debit = 0
        await app.get(`/journal/get/all/${inputs.sdate}/${inputs.edate}/${k.id}/2/2/2/2/1`).then(resp=>{
          (resp.data).map((p)=>{
           if(p.t_type === 'CREDIT'){
             credit = credit + parseFloat(p.amt)
           }
           if(p.t_type === 'DEBIT'){
             debit = debit + parseFloat(p.amt)
           }
          })
         }).catch(errp=>{
        showToastMessage('Invalid data found the loop ...: ' + errp, 'error')
         })
         
        dataObj.credit= credit,
        dataObj.debit = debit
        dataObj.acc_type_id = k.acc_type_id,
        dataObj.name = k.name,
        dataObj.accountCode= k.accountCode,
        dataObj.id = k.id
        setPrdObj(tasks => [...tasks, { ...dataObj }]) 
        
      
      })
    
      }).catch(err=>{
       showToastMessage('Invalid data found the loop ...: ' + err, 'error')
      })
       
    }
  }
  
}
  catch(err){
showToastMessage(err, 'error')
  } 
  
   }
   const handleView = async e =>{ 
    setCount(Math.floor(Math.random() * 10))
    displayResult()

    }
    
  return (


    <Box sx={{ minHeight: 370, flexGrow: 1, maxWidth: 3900 }}>

      <DocsExample href="ref/" add="BALANCE SHEET REPORT">
           
           <CTable>
           <CTableRow>
         <CTableDataCell><CFormInput type='date' name='sdate' value={inputs.sdate}  onChange={handleChange} /></CTableDataCell>
         <CTableDataCell><CFormInput type='date' name='edate' value={inputs.edate} onChange={handleChange} /></CTableDataCell>
         <CTableDataCell><CButton onClick={handleView}>View</CButton> </CTableDataCell><CTableDataCell> <Link onClick={print}><Print /></Link></CTableDataCell>
       </CTableRow>
           </CTable>
           <div id='printableDiv'>
      <CTable>
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell colSpan={4} style={{textAlign: 'center'}}>Balance Sheet Report for period {inputs.sdate} to {inputs.edate}		
</CTableHeaderCell>
          </CTableRow>
          <CTableRow>
          <CTableHeaderCell>ACCOUNT CODE</CTableHeaderCell>
            <CTableHeaderCell>ACCOUNT NAME</CTableHeaderCell>
            <CTableHeaderCell>DEBIT</CTableHeaderCell>
            <CTableHeaderCell>CREDIT</CTableHeaderCell>
           
          </CTableRow>
        </CTableHead>
        <CTableBody>
        <CTableRow>
        <CTableHeaderCell>01</CTableHeaderCell>
          <CTableHeaderCell colSpan={4}>ASSETS</CTableHeaderCell>
        </CTableRow>
       
{
  prdObj.length === 0? '': prdObj.map((item, index)=>{
  if(asset.includes(item.acc_type_id)){
    TCREDIT = TCREDIT + parseFloat(item.credit)
    TDEBIT = TDEBIT + parseFloat(item.debit)
    if(item.debit === 0 && item.credit === 0) return
    else{
  return(
    <CTableRow key={index}>
       <CTableDataCell>{item.accountCode}</CTableDataCell>
    <CTableDataCell>{item.name}</CTableDataCell>
    <CTableDataCell>{item.debit === 0? '': formatCurreny.format(item.debit)}</CTableDataCell>
  <CTableDataCell>{item.credit===0? '': formatCurreny.format(item.credit)}</CTableDataCell>
  
  </CTableRow>
  )
}}
})
}

<CTableRow>
         
          <CTableHeaderCell></CTableHeaderCell>
            <CTableHeaderCell>TOTAL ASSETS</CTableHeaderCell>
            <CTableHeaderCell>{formatCurreny.format(TDEBIT)}</CTableHeaderCell>
            <CTableHeaderCell>{formatCurreny.format(TCREDIT)}</CTableHeaderCell>
           
          </CTableRow>
          <CTableRow>
          <CTableHeaderCell colSpan={4}></CTableHeaderCell>
            </CTableRow>
<CTableRow>

<CTableHeaderCell>05</CTableHeaderCell>
          <CTableHeaderCell colSpan={3}>LIABILITIES</CTableHeaderCell>
        </CTableRow>
  {
     prdObj.length === 0? '': prdObj.map((item, index)=>{
   if(liabilities.includes(item.acc_type_id)){
  ECREDIT = ECREDIT + parseFloat(item.credit)
    EDEBIT = EDEBIT + parseFloat(item.debit)
    if(item.debit === 0 && item.credit === 0) return
    else{
  return(
    <CTableRow key={index}>
       <CTableDataCell>{item.accountCode}</CTableDataCell>
    <CTableDataCell>{item.name}</CTableDataCell>
    <CTableDataCell>{item.debit === 0? '': formatCurreny.format(item.debit)}</CTableDataCell>
  <CTableDataCell>{item.credit===0? '': formatCurreny.format(item.credit)}</CTableDataCell>
  
  </CTableRow>
  )
}}
})
}
<CTableRow>
         
          <CTableHeaderCell></CTableHeaderCell>
            <CTableHeaderCell>TOTAL LIABILITIES</CTableHeaderCell>
            <CTableHeaderCell>{formatCurreny.format(EDEBIT)}</CTableHeaderCell>
            <CTableHeaderCell>{formatCurreny.format(ECREDIT)}</CTableHeaderCell>
          </CTableRow>
          <CTableRow>
          <CTableHeaderCell colSpan={4}></CTableHeaderCell>
            </CTableRow>
            <CTableRow>
<CTableHeaderCell>08</CTableHeaderCell>
          <CTableHeaderCell colSpan={3}>EQUITY</CTableHeaderCell>
        </CTableRow>
  {
     prdObj.length === 0? '': prdObj.map((item, index)=>{
   if(equity.includes(item.acc_type_id)){
  EQCREDIT = EQCREDIT + parseFloat(item.credit)
    EQDEBIT = EQDEBIT + parseFloat(item.debit)
    if(item.debit === 0 && item.credit === 0) return
    else{
  return(
    <CTableRow key={index}>
       <CTableDataCell>{item.accountCode}</CTableDataCell>
    <CTableDataCell>{item.name}</CTableDataCell>
    <CTableDataCell>{item.debit === 0? '': formatCurreny.format(item.debit)}</CTableDataCell>
  <CTableDataCell>{item.credit===0? '': formatCurreny.format(item.credit)}</CTableDataCell>
  
  </CTableRow>
  )
}}
})
}
<CTableRow>
         
          <CTableHeaderCell></CTableHeaderCell>
            <CTableHeaderCell>TOTAL EQUITY</CTableHeaderCell>
            <CTableHeaderCell>{formatCurreny.format(EQDEBIT)}</CTableHeaderCell>
            <CTableHeaderCell>{formatCurreny.format(EQCREDIT)}</CTableHeaderCell>
          </CTableRow>
          <CTableRow>
          <CTableHeaderCell colSpan={4}></CTableHeaderCell>
            </CTableRow>
          <CTableRow>
          <CTableHeaderCell></CTableHeaderCell>
            <CTableHeaderCell>LIABILITIES - EQUITY</CTableHeaderCell>
            <CTableHeaderCell>{formatCurreny.format(EDEBIT - EQDEBIT)}</CTableHeaderCell>
            <CTableHeaderCell>{formatCurreny.format(ECREDIT - EQCREDIT)}</CTableHeaderCell>
           </CTableRow>
  </CTableBody>
      </CTable>
      </div>
      </DocsExample>
   </Box>
  );
}