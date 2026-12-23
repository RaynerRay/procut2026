"use client";
import {useState,type FormEvent} from "react";
import {ArrowUpRight,Paperclip,CheckCircle2} from "lucide-react";
import {SITE_CONFIG,whatsappUrl} from "@/config/site";
export function QuoteForm(){
 const [sent,setSent]=useState(false);const [fileName,setFileName]=useState("");const [reference,setReference]=useState("");
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const form=new FormData(e.currentTarget);const ref=`PC-${SITE_CONFIG.copyrightYear}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;setReference(ref);
 const fields=[`Enquiry reference: ${ref}`,`Name: ${form.get("name")}`,`Company: ${form.get("company")||"Not supplied"}`,`Phone: ${form.get("phone")}`,`Email: ${form.get("email")||"Not supplied"}`,`Service needed: ${form.get("service")}`,`Size / dimensions: ${form.get("size")||"Not supplied"}`,`Indoor or outdoor: ${form.get("environment")||"Not supplied"}`,`Quantity: ${form.get("quantity")||"Not supplied"}`,`Location: ${form.get("location")||"Not supplied"}`,`Message: ${form.get("message")}`,`Drawing or photo selected: ${fileName||"None"}`].join("\n");
 const subject=encodeURIComponent(`PROCUT Engineering custom quote enquiry ${ref}`);const body=encodeURIComponent(fields);const mail=SITE_CONFIG.email?`mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`:"";const wa=whatsappUrl(`Hello ${SITE_CONFIG.companyName}, I would like to request a custom quote.\n\n${fields}`);if(mail)window.location.href=mail;else if(wa)window.open(wa,"_blank","noopener,noreferrer");setSent(true);
 }
 if(sent)return <div className="success-panel"><CheckCircle2 size={42}/><h3>Your enquiry is prepared.</h3><p>Your reference is {reference}. Complete the email or WhatsApp send action in the window that opened. This database-free website does not store enquiries or upload attachments.</p><button className="button button-dark" onClick={()=>{setSent(false);setFileName("")}}>Submit another enquiry</button></div>;
 return <form className="quote-form" onSubmit={submit}><div className="form-grid">
 <label>Name *<input name="name" required placeholder="Your full name"/></label><label>Company<input name="company" placeholder="Company / organisation"/></label>
 <label>Phone *<input name="phone" required placeholder="0772 340 505"/></label><label>Email<input type="email" name="email" placeholder="you@company.com"/></label>
 <label>Service needed *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{["Sheet Metal Fabrication","Electrical Enclosures","Electrical Wiring, Switchgear & Motor Controls","Copper Busbars — Supply & Installation","Steel Trunking & Accessories","Installation","Maintenance & Support","Other / Custom Requirement"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Size / dimensions<input name="size" placeholder="Dimensions, drawing reference or size"/></label>
 <label>Indoor or outdoor<select name="environment" defaultValue=""><option value="">Select environment</option><option>Indoor</option><option>Outdoor</option><option>Both / not sure</option></select></label>
 <label>Quantity<input name="quantity" placeholder="Required quantity"/></label>
 <label className="full-field">Location<input name="location" placeholder="Town, site or project location"/></label>
 <label className="full-field">Message *<textarea name="message" required rows={5} placeholder="Tell us what you need, the application, site conditions, material or finish preferences and any other relevant details."/></label>
 <label className="full-field file-field"><span><Paperclip size={17}/> Upload drawing or photo (optional)</span><input type="file" accept=".pdf,.jpg,.jpeg,.png,.dwg,.dxf" onChange={e=>setFileName(e.target.files?.[0]?.name||"")}/><small>{fileName||"PDF, JPG, PNG, DWG or DXF. The file is not uploaded by this website; attach it manually to your email or WhatsApp message."}</small></label>
 </div><p className="form-note">By submitting, you agree that PROCUT may use the details provided to respond to your enquiry. Avoid including confidential information.</p><button className="button button-orange submit-button" type="submit">Request my quote <ArrowUpRight size={17}/></button><p className="form-note">Your email app will open with the enquiry prepared. You can also contact PROCUT directly using the WhatsApp details on this website.</p></form>;
}
