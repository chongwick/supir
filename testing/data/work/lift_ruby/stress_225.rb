SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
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
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
v23 = nil
def fact_1(v3 = Float::MAX, *)
    v6 = nil
    def late_34(v40 = nil, *v41)
        v23 = nil
        Object.define_method(:inner_42) do |*|
            v43 = (v40 != 10)
            return v43
            return
        end
        v23 = ->(v25 = nil, *) do
            v22 = 0
            v22 = (v22 + v25 rescue __js_op(:+, v22, v25))
            v28 = (v22 < 5 rescue __js_op(:<, v22, 5))
            if v28
                v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
            end
            return v22
        end
        v45 = inner_42()
        return v45
    end
    v11 = (v3 - 1 rescue __php_op(:-, v3, 1))
    v12 = fact_1(v11)
    v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
    return
    return v6
end
v67 = nil
v69 = (v67 == 2)
if v69
end
v65 = nil
for v67 in __values(v65)
    v67 = (v67 + 1 rescue __php_op(:+, v67, 1))
end
v16 = fact_1(method(:fact_1))
v18 = __assert(v16, 1)
v20 = __foreign("strlen", "builtin")
puts(v20)
v3 = nil
v23 = ->(v25 = nil, *) do
    v22 = 0
    v22 = (v22 + v25 rescue __js_op(:+, v22, v25))
    v28 = (v22 < 5 rescue __js_op(:<, v22, 5))
    if v28
        v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
    end
    return v22
end
v33 = v23.call(v69)
v5 = (v3 < v33 rescue __js_op(:<, v3, v33))
if v5
    v6 = 1
end
