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
v3 = (v1 + v2 rescue __js_op(:+, v1, v2))
puts(v3)
v5 = (v1 - v2 rescue __php_op(:-, v1, v2))
puts(v5)
v7 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v7)
v9 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
puts(v9)
v10 = nil
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v58 = nil
v1 += 1
v67 = v1
v15 = (v58.to_s + v67.to_s)
puts(v15)
v25 = (v1 < v2 rescue __php_op(:<, v1, v2))
puts(v25)
v19 = (v1 != v2)
puts(v19)
v21 = (v1.eql?(v2))
puts(v21)
v53 = (!v1.eql?(v2))
puts(v53)
v54 = nil
v23 = (!v1.eql?(v54))
puts(v23)
puts(v25)
v27 = (v1 <= v2 rescue __js_op(:<=, v1, v2))
puts(v27)
v29 = (v1 <=> v2)
puts(v29)
v31 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v31)
v33 = (v1 <=> v2)
puts(v33)
v35 = (__php_true(v1) && __php_true(v2))
puts(v35)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
while true
    v99 = (0 < 6)
    break unless v99
    v96 = 0
    v96 = (v96 + 1 rescue __num(v96) + 1)
    v101 = 0
    while true
        v111 = (v96 > 3 rescue __js_op(:>, v96, 3))
        if v111
            brk_97 = true
            break
        end
        v104 = (v101 < v1 rescue __js_op(:<, v101, v1))
        break unless v104
        v51 = __ushr(v1, v2)
        puts(v51)
        v52 = nil
        v45 = (v1 ^ v52 rescue __php_op(:^, v1, v52))
        v106 = (v45 == 6)
        if v106
            nxt_97 = true
            break
        end
        v101 = (v101 + 1 rescue __num(v101) + 1)
    end
    if brk_97
        brk_97 = false
        break
    end
    if nxt_97
        nxt_97 = false
        next
    end
    v61 = (+v1 rescue __num(v1))
    v61 = (v61 + 1 rescue __num(v61) + 1)
end
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v43)
v45 = (v1 ^ v52 rescue __php_op(:^, v1, v52))
puts(v45)
v122 = nil
v120 = (v122..4)
v129 = v120.each(&v33)
v87 = 0
v87 = (v87 + v129 rescue __js_op(:+, v87, v129))
puts(v87)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v62 = nil
puts(v62)
v51 = __ushr(v1, v2)
puts(v51)
v52 = nil
puts(v10)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v63 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v63)
puts(v65)
puts(v67)
v69 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v69)
v73 = (__php_true(v1) ? "yes" : "no")
puts(v73)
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
