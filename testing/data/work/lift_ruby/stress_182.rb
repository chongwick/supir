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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v64 = nil
v1 = 12
v2 = 5
v87 = 5
v87 = (v87 - 1 rescue __js_op(:-, v87, 1))
v92 = (v87 >= nil rescue __php_op(:>=, v87, nil))
v3 = (v1 + v92 rescue __php_op(:+, v1, v92))
puts(v3)
v5 = (v1 - v2 rescue __php_op(:-, v1, v2))
puts(v5)
v7 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v7)
v9 = (v1 / v2 rescue __php_op(:/, v1, v2))
puts(v9)
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
v12 = nil
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
puts(false)
v17 = (v1 == v12)
puts(v17)
puts(Float::NAN)
v21 = (v1.eql?(v2))
puts(v21)
v23 = (!v1.eql?(v2))
puts(v23)
v119 = nil
v121 = nil
v126 = (v119.respond_to?(:call) ? v119.call(v121) : nil)
puts(v126)
v26 = nil
v85 = __to_object(v1)
v129 = v119.call(2)
v27 = (v85 ^ v129 rescue __php_op(:^, v85, v129))
puts(v27)
puts(Float::INFINITY)
v31 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v31)
v33 = (v26 <=> v2)
puts(v33)
v35 = (v1 >> v2 rescue __php_op(:>>, v1, v2))
puts(v35)
v36 = nil
v37 = (v1 || Float::INFINITY)
puts(v37)
v38 = nil
v39 = (!!__php_true(v38) ^ !!__php_true(v2))
puts(v39)
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
v43 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v43)
v45 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v45)
puts(v37)
v77 = __to_f(v1)
puts(v77)
v78 = nil
v49 = (v78 >> v2 rescue __php_op(:>>, v78, v2))
puts(v49)
v51 = __ushr("", v2)
puts(v51)
puts(v36)
v119 = ->(v121 = nil, *) do
    v124 = __js_try(:<, v64, Float::INFINITY)
    if v124
        v126 = (v119.respond_to?(:call) ? v119.call(v121) : nil)
    end
    return
    v118 = 0
    v118 = (v118 + v121 rescue __js_op(:+, v118, v121))
    return v118
end
v55 = (+v1 rescue __num(v1))
puts(v55)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v59 = (-v43 rescue -__num(v43))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v1 = (v1 - 1 rescue __num(v1) - 1)
v63 = v1
puts(v63)
v64 = nil
v65 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v65)
v1 = (v1 - 1 rescue __num(v1) - 1)
v67 = v1
puts(v67)
puts(nil)
puts(v23)
v75 = __to_i(v1)
puts(v75)
puts("caf\u{e9} \u{2603}")
v81 = (!!__php_true(v1))
puts(v81)
v83 = Array(v27)
puts(v83)
puts(v85)
