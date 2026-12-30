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
def __js_or(left, right)
    __js_true(left) ? left : right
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
v3 = (v1 + v2 rescue __php_op(:+, v1, v2))
puts(v3)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v66 = nil
puts(v66)
v7 = (__php_true(v1) || __php_true(v2))
puts(v7)
v9 = (v1 / v2 rescue __php_op(:/, v1, v2))
puts(v9)
v69 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
v11 = (v1 % v69 rescue __php_op(:%, v1, v69))
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v17 = (v1 == v2)
puts(v17)
v19 = (v1 != v2)
puts(v19)
v21 = (v1.eql?(v2))
puts(v21)
v23 = (v1 == v2)
puts(v23)
v25 = (v1 < v2 rescue __php_op(:<, v1, v2))
puts(v25)
v27 = (v1 <= v2)
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
v31 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v31)
v33 = (v1 <=> v2)
puts(v33)
v35 = (v1 >= v2)
puts(v35)
v37 = __js_or(v1, v2)
puts(v37)
v38 = nil
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
v41 = (v1 - v2 rescue __php_op(:-, v1, v2))
puts(v41)
v43 = (v1 | v41 rescue __php_op(:|, v1, v41))
puts(v43)
v45 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v45)
v47 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v47)
v49 = (v1 >> v2 rescue __php_op(:>>, v1, v2))
puts(v49)
v51 = __ushr(v1, v2)
puts(v51)
v53 = (v1.nil? ? v2 : v1)
puts(v53)
v55 = (!__php_true(v1))
puts(v55)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
puts(6)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
v67 = v17
v17 = (v17 + 1 rescue __num(v17) + 1)
puts(v67)
puts(v69)
v73 = (__php_true(v1) ? v38 : "no")
puts(v73)
class Point
end
def area(w:, h: (12 % nil rescue __php_op(:%, 12, nil)))
    v109 = w
    v111 = h
    v112 = (v109 == v111)
    return v112
end
v75 = __to_i(v1)
puts(v75)
v77 = __to_f(v1)
puts(v77)
v79 = v1.to_s
puts(v79)
v81 = (!!__php_true(v1))
puts(v81)
v83 = Array(v1)
puts(v83)
v85 = __to_object(v1)
puts(v85)
