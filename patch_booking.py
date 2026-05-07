import re

# 1. Update booking.js to use vehicleType in finding Best SM and creating booking

js_path = r"c:\NEON SERVE\booking.js"
with open(js_path, "r", encoding="utf-8") as f:
    js = f.read()

patch_pool = """
    // --- Determine vehicle type based on issue ---
    let vType = null;
    if (svc.spec === 'Relocation') {
        if (CS.issueName.includes('Mini Truck')) vType = 'Tata Ace (Chota Hathi)';
        else if (CS.issueName.includes('1 BHK')) vType = 'Pickup Truck';
        else if (CS.issueName.includes('2 BHK') || CS.issueName.includes('3 BHK')) vType = 'Large Truck';
        else if (CS.issueName.includes('Bike')) vType = 'Bike/Scooter';
    }

    // STEP 1: Base pool — spec + pincode + timeslot match
    let pool = SERVICEMEN.filter(sm =>
      sm.status === 'active' &&
      sm.spec === svc.spec &&
      sm.pincs.includes(CS.pincode) &&
      sm.slots.includes(CS.timeSlot) &&
      (vType ? sm.vehicle === vType : true)
    );
"""
js = re.sub(r"// STEP 1: Base pool.*?let pool = SERVICEMEN\.filter\(sm =>.*?sm\.slots\.includes\(CS\.timeSlot\)\s*\);", patch_pool, js, flags=re.DOTALL)

patch_create = """
      let vType = null;
      if (CS.serviceId === 'move') {
          if (CS.issueName.includes('Mini Truck')) vType = 'Tata Ace (Chota Hathi)';
          else if (CS.issueName.includes('1 BHK')) vType = 'Pickup Truck';
          else if (CS.issueName.includes('2 BHK') || CS.issueName.includes('3 BHK')) vType = 'Large Truck';
          else if (CS.issueName.includes('Bike')) vType = 'Bike/Scooter';
      }

      await NSStore.createBooking({
        id:            bId,
        vehicleType:   vType,
"""
js = re.sub(r"await NSStore\.createBooking\(\{\s*id:\s*bId,", patch_create, js, flags=re.DOTALL)

with open(js_path, "w", encoding="utf-8") as f:
    f.write(js)
print("Patched booking.js")

# 2. Update ns-store.js to include vehicle in createBooking, declineBargainAndReassign, autoReassignExpiredOrder

store_path = r"c:\NEON SERVE\ns-store.js"
with open(store_path, "r", encoding="utf-8") as f:
    store = f.read()

patch_order = """
      id:           newId,
      vehicleType:  data.vehicleType  || null,
"""
store = re.sub(r"id:\s*newId,", patch_order, store)

patch_reassign1 = """
    const candidates = (activeSMs || []).filter(s => 
      s.spec === order.service && 
      (s.pincs.includes(order.pincode) || s.pincs.length === 0) &&
      (s.slots.includes(order.time) || order.time === '—' || s.slots.length === 0) &&
      (order.service === 'Relocation' && order.vehicleType ? s.vehicle === order.vehicleType : true) &&
      s.id !== smId
    );
"""
store = re.sub(r"const candidates = \(activeSMs \|\| \[\]\)\.filter\(s =>\s*s\.spec === order\.service &&\s*\(s\.pincs\.includes\(order\.pincode\) \|\| s\.pincs\.length === 0\) &&\s*\(s\.slots\.includes\(order\.time\) \|\| order\.time === '—' \|\| s\.slots\.length === 0\) &&\s*s\.id !== smId\s*\);", patch_reassign1, store, flags=re.DOTALL)

patch_reassign2 = """
      const pool = (activeSMs || []).filter(s =>
        (s.spec && (svcName.toLowerCase().includes(s.spec.toLowerCase()) ||
                    s.spec.toLowerCase().includes(svcName.toLowerCase().split(' ')[0]))) &&
        s.pincs && s.pincs.includes(order.pincode) &&
        s.slots && s.slots.includes(order.time) &&
        (order.service === 'Relocation' && order.vehicleType ? s.vehicle === order.vehicleType : true)
      );
"""
store = re.sub(r"const pool = \(activeSMs \|\| \[\]\)\.filter\(s =>\s*\(s\.spec && \(svcName\.toLowerCase\(\)\.includes\(s\.spec\.toLowerCase\(\)\) \|\|\s*s\.spec\.toLowerCase\(\)\.includes\(svcName\.toLowerCase\(\)\.split\(' '\)\[0\]\)\)\) &&\s*s\.pincs && s\.pincs\.includes\(order\.pincode\) &&\s*s\.slots && s\.slots\.includes\(order\.time\)\s*\);", patch_reassign2, store, flags=re.DOTALL)

with open(store_path, "w", encoding="utf-8") as f:
    f.write(store)
print("Patched ns-store.js")
