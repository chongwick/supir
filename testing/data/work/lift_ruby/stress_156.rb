def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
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
def gen_37(*)
    v39 = nil
    v41 = nil
    v44 = nil
end
v2 = nil
v4 = nil
v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
if v9
    v47 = nil
    puts(v47)
    v48 = nil
    raise(v48)
    v45 = gen_37()
    for v47 in __values(v45)
    end
end
v1 = 0
v2 = nil
v2 = ->(v4 = nil, *) do
    v1 = (v1 + v4 rescue __js_op(:+, v1, v4))
    v7 = (v1 <=> 2)
    if __js_true(v7)
        v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
    end
    return v1
    v54 = nil
    v56 = (v54 == 2)
    if v56
        v68 = proc do |**v69|
            v26 = StandardError.new("again")
            v49 = 0
            v70 = (v26 * v49)
            next v70
        end
        return 0
    end
end
v54 = nil
v12 = v2.call(v54)
puts(v12)
puts(v1)
