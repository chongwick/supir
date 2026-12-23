def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __to_f(value)
    case value
    when true then 1.0
    else value.respond_to?(:to_f) ? value.to_f : 0.0
    end
end
def __to_object(value)
    case value
    when nil then {}
    when Hash then value
    when Array then value.each_with_index.to_h { |item, index| [index, item] }
    when Integer, Float, String, true, false then { "scalar" => value }
    else value
    end
end
v1 = 12
v2 = 5
v87 = 0
v91 = v87
v87 = (v87 + 1 rescue __num(v87) + 1)
v85 = __to_object(v91)
v3 = (v85 == v2)
puts(v3)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
v5 = (v1 - v13 rescue __php_op(:-, v1, v13))
puts(v5)
v9 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v9)
v26 = nil
v7 = (v1 * v26 rescue __php_op(:*, v1, v26))
puts(v7)
puts(v9)
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
v42 = nil
v90 = (v87 << v42 rescue __js_op(:<<, v87, v42))
v11 = (v1 % v90 rescue __php_op(:%, v1, v90))
puts(v11)
puts(v85)
v86 = nil
puts(v86)
v14 = nil
v35 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v35)
v36 = nil
puts(v36)
v16 = nil
v81 = (!!__php_true(v1))
puts(v81)
v82 = nil
puts(v82)
v79 = v1.to_s
v19 = (v1 + v79 rescue __php_op(:+, v1, v79))
puts(v19)
v53 = (v16.nil? ? v2 : v16)
puts(v53)
v54 = nil
v21 = (v1.eql?(v54))
puts(v21)
v59 = (-v1 rescue -__num(v1))
if __js_true(v59)
    while true
        next
        break unless __js_true(v90)
        v92 = 0
        return
        v106 = v87
        v87 = (v87 + 1 rescue __num(v87) + 1)
    end
else
end
v23 = (v1.eql?(v2))
puts(v23)
v27 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
puts(v27)
v45 = (!v1.eql?(v2))
v37 = (v45 || v2)
v29 = (v1 > v37 rescue __php_op(:>, v1, v37))
puts(v29)
v31 = (2 >= v2 rescue __php_op(:>=, 2, v2))
puts(v31)
puts(v106)
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
v61 = (+v81 rescue __num(v81))
puts(v61)
v62 = nil
if v62
end
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v43)
puts(v45)
v51 = __ushr(v1, v45)
puts(v51)
v49 = (v1 >> v29 rescue __php_op(:>>, v1, v29))
puts(v49)
puts(v14)
v77 = __to_f(v1)
puts(v77)
v78 = nil
puts(v78)
v80 = nil
v55 = (!__php_true(v80))
puts(v55)
puts(v3)
while true
    break
    v95 = (v92 < 4 rescue __js_op(:<, v92, 4))
    break unless v95
    v92 = (v92 + 1 rescue __num(v92) + 1)
    redo
end
puts(v59)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
puts(v39)
v67 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v67)
v69 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v69)
v75 = __to_i(v1)
puts(v75)
v76 = nil
v33 = (v76 <=> v2)
v73 = (__php_true(v1) ? v33 : v29)
puts(v73)
v83 = Array(v1)
puts(v83)
