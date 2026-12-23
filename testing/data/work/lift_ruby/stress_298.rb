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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v74 = nil
def late_85(v91 = nil, *v92)
    Object.define_method(:inner_93) do |*|
        v94 = (v91 + 10 rescue __php_op(:+, v91, 10))
        return v94
    end
    v96 = inner_93()
    return v96
end
v4 = [Float::INFINITY, 2]
v7 = [3]
v8 = { "a" => v4, "b" => v7 }
v42 = ->(v44 = nil, *) do
    v55 = nil
    v84 = v74.call(2)
    v56 = (v55 < v84 rescue __js_op(:<, v55, v84))
    if v56
        v57 = 1
    end
    return
    v41 = (2 | v44 rescue __js_op(:|, 2, v44))
    v88 = late_85(1)
    puts(v88)
    v89 = nil
    v47 = (v41 < v89 rescue __js_op(:<, v41, v89))
    if v47
        v62 = (v55.eql?(1))
        v49 = (v62.respond_to?(:call) ? v62.call(v44) : nil)
    end
    return v41
end
v23 = nil
v52 = v42.call(v23)
for v10 in __values(v52)
    v11 = nil
    v13 = nil
    v13 = (v13 * 1 rescue __php_op(:*, v13, 1))
    puts(v10, v13)
    next
end
for v13 in __values(v11)
    v15 = (!!__php_true(v13) ^ !!__php_true(2))
    if v15
        next
        v74 = ->(v76 = nil, *) do
            v73 = ("A" * 65536)
            v73 = (v73.to_s + v76.to_s)
            if __js_true(v11)
                return
                v81 = (v74.respond_to?(:call) ? v74.call(v76) : nil)
            end
            return v73
        end
    end
    v13 = (v13 * 1 rescue __php_op(:*, v13, 1))
end
