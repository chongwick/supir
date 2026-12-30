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
def inner_95(*)
    v93 = nil
    v96 = (v93 + 10 rescue __js_op(:+, v93, 10))
    return v96
end
while true
    v118 = (0 == 2)
    if v118
        next
        break
        next
    end
    v116 = (0 < 4)
    break unless v116
    v1 = 12
    v53 = (v1.nil? ? 1 : v1)
    v53 = (v53 + 1 rescue __num(v53) + 1)
end
v1 = 12
v2 = 5
v17 = (v1 == v2)
puts(v17)
v18 = nil
v3 = (v1 + v18 rescue __php_op(:+, v1, v18))
puts(v3)
v69 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v69)
v50 = nil
puts(v50)
v44 = nil
puts(v44)
v67 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v67)
v68 = nil
puts(v68)
v8 = nil
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
v42 = nil
puts(v42)
v66 = nil
v83 = Array(v66)
puts(v83)
v84 = nil
def late_87(v93 = nil, *v94)
    v98 = inner_95()
    return v98
end
v90 = late_87(1)
puts(v90)
v48 = nil
v123 = (v84 > v48 rescue __js_op(:>, v84, v48))
if v123
end
v102 = [1, 2]
puts(v102)
v104 = nil
v9 = (v8 / v104 rescue __php_op(:/, v8, v104))
puts(v9)
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
puts(3)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v118 = (0 == 2)
v19 = (v1.eql?(v118))
puts(v19)
v77 = __to_f(v1)
puts(v77)
v78 = nil
v93 = nil
v96 = (v93 + 10 rescue __js_op(:+, v93, 10))
v21 = (v78.eql?(v96))
puts(v21)
v111 = (0 < 6)
v23 = (!v1.eql?(v111))
puts(v23)
v25 = (v1 < v2 rescue __php_op(:<, v1, v2))
puts(v25)
v27 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
puts(v27)
v81 = (!!__php_true(v1))
puts(v81)
v82 = nil
v29 = (v1 > v82 rescue __php_op(:>, v1, v82))
puts(v29)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v58 = nil
v31 = (v58 >= v2 rescue __php_op(:>=, v58, v2))
puts(v31)
v33 = (!v1.eql?(v2))
puts(v33)
puts(v102)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v39 = (!!__php_true(v48) ^ !!__php_true(v2))
puts(v39)
v45 = (v1 ^ v82 rescue __php_op(:^, v1, v82))
puts(v45)
v51 = __ushr(v1, v2)
puts(v51)
v53 = (v1.nil? ? 1 : v1)
puts(v53)
puts(v44)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
puts(v111)
v73 = (__php_true(v1) ? "yes" : "no")
puts(v73)
v75 = __to_i(v1)
puts(v75)
puts(v83)
v85 = __to_object(v1)
puts(v85)
