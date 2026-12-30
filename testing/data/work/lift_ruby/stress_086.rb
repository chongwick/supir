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
v89 = nil
v1 = 12
v2 = 5
v3 = (v1 + v2 rescue __php_op(:+, v1, v2))
puts(v3)
v5 = (v1 < v2 rescue __php_op(:<, v1, v2))
puts(v5)
v7 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v7)
v8 = nil
v75 = __to_i(v1)
v9 = (v1 / v75 rescue __js_op(:/, v1, v75))
puts(v9)
v11 = (v1 % v2)
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v17 = (v1 == v2)
puts(v17)
v19 = (v1 != v2)
puts(v19)
v85 = __to_object(v1)
puts(v85)
v86 = nil
v21 = (v86 * v2 rescue __php_op(:*, v86, v2))
puts(v21)
v23 = (v1 != v2)
puts(v23)
v25 = (v1.to_s + v2.to_s)
puts(v25)
v27 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
v31 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v31)
v33 = (v1 <=> v2)
puts(v33)
v35 = (__php_true(v1) && __php_true(v2))
puts(v35)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
v40 = nil
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v43)
v53 = __ushr(v1, v2)
puts(v53)
v54 = nil
v73 = (__php_true(v54) ? Float::EPSILON : "no")
puts(v73)
v47 = (v17 << v2 rescue __php_op(:<<, v17, v2))
puts(v47)
v79 = v1.to_s
puts(v79)
v80 = nil
puts(v80)
puts(v8)
return
v55 = (!__php_true(v1))
puts(v55)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v63 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v63)
v1 -= 1
v65 = v1
puts(v65)
v66 = nil
v67 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v67)
v69 = v43
v43 = (v43 - 1 rescue __num(v43) - 1)
puts(v69)
puts(v73)
v89 = ->(*) do
    v87 = 0
    return v87
    Object.define_method(:f_88) do |*|
        return
        v87 = 5
        return
        v92 = v89.call()
        return v92
    end
end
puts(v66)
v77 = __to_f(v1)
puts(v77)
v81 = (!!__php_true(v40))
puts(v81)
v83 = Array(v39)
puts(v83)
